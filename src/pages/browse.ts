import { SkillsService } from '../services/skills';
import { ConnectionsService } from '../services/connections';
import { AuthService } from '../services/auth';
import { SKILL_CATEGORIES } from '../config/supabase';
import { LoadingManager } from '../utils/loading';

export class BrowsePage {
  private currentUser: any = null;
  private skills: any[] = [];
  private filters = {
    category: '',
    type: '',
    search: ''
  };

  async render() {
    await this.loadData();
    
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
      <div class="container py-5">
        <div class="row">
          <div class="col-lg-10 mx-auto">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h2 class="fw-bold">Browse Skills</h2>
              <a href="#" onclick="window.router.navigate('/skills')" class="btn btn-outline-primary">
                Manage My Skills
              </a>
            </div>
            
            <!-- Filters -->
            <div class="card border-0 shadow-sm mb-4">
              <div class="card-body">
                <div class="row g-3">
                  <div class="col-md-4">
                    <label for="search" class="form-label">Search</label>
                    <input type="text" class="form-control" id="search" placeholder="Search skills..." 
                           value="${this.filters.search}">
                  </div>
                  <div class="col-md-4">
                    <label for="category-filter" class="form-label">Category</label>
                    <select class="form-select" id="category-filter">
                      <option value="">All Categories</option>
                      ${SKILL_CATEGORIES.map(cat => `
                        <option value="${cat}" ${this.filters.category === cat ? 'selected' : ''}>${cat}</option>
                      `).join('')}
                    </select>
                  </div>
                  <div class="col-md-4">
                    <label for="type-filter" class="form-label">Type</label>
                    <select class="form-select" id="type-filter">
                      <option value="">All Types</option>
                      <option value="offer" ${this.filters.type === 'offer' ? 'selected' : ''}>Offers</option>
                      <option value="request" ${this.filters.type === 'request' ? 'selected' : ''}>Requests</option>
                    </select>
                  </div>
                </div>
                <div class="row mt-3">
                  <div class="col-12">
                    <button class="btn btn-primary" onclick="window.browsePage.applyFilters()">
                      Apply Filters
                    </button>
                    <button class="btn btn-outline-secondary ms-2" onclick="window.browsePage.clearFilters()">
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Skills Grid -->
            <div class="row g-4" id="skills-container">
              ${this.skills.length === 0 ? `
                <div class="col-12">
                  <div class="card border-0 shadow-sm">
                    <div class="card-body text-center py-5">
                      <h5 class="text-muted">No skills found</h5>
                      <p class="text-muted">Try adjusting your filters or check back later.</p>
                    </div>
                  </div>
                </div>
              ` : this.renderSkills()}
            </div>
          </div>
        </div>
      </div>
      
      ${this.renderConnectionModal()}
    `;

    this.setupEventListeners();
  }

  private async loadData() {
    this.currentUser = await AuthService.getCurrentUser();
    
    const { data } = await SkillsService.getSkills(this.filters);
    this.skills = (data || []).filter(skill => skill.user_id !== this.currentUser?.id);
  }

  private renderSkills() {
    return this.skills.map(skill => `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <div class="d-flex align-items-center mb-3">
              <img src="${skill.users?.image_url || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'}" 
                   alt="${skill.users?.name}" 
                   class="rounded-circle me-3" 
                   style="width: 40px; height: 40px; object-fit: cover;">
              <div>
                <h6 class="mb-0">${skill.users?.name || 'Anonymous'}</h6>
                <small class="text-muted">${skill.category}</small>
              </div>
            </div>
            
            <div class="mb-3">
              <span class="badge bg-${skill.type === 'offer' ? 'success' : 'primary'} mb-2">${skill.type}</span>
              <h5 class="card-title">${skill.title}</h5>
              <p class="card-text text-muted">${skill.description}</p>
            </div>
            
            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">${new Date(skill.created_at).toLocaleDateString()}</small>
                <button class="btn btn-sm btn-primary" onclick="window.browsePage.openConnectionModal('${skill.id}', '${skill.users?.id}', '${skill.title}')">
                  Connect
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  private renderConnectionModal() {
    return `
      <div class="modal fade" id="connectionModal" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Send Connection Request</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <p>Send a connection request for: <strong id="skill-title"></strong></p>
              <form id="connection-form">
                <div class="mb-3">
                  <label for="message" class="form-label">Message (Optional)</label>
                  <textarea class="form-control" id="message" rows="3" placeholder="Introduce yourself or explain why you're interested..."></textarea>
                </div>
                <input type="hidden" id="skill-id">
                <input type="hidden" id="provider-id">
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn btn-primary" onclick="window.browsePage.sendConnectionRequest()">Send Request</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private setupEventListeners() {
    // Make this instance available globally for modal callbacks
    (window as any).browsePage = this;

    // Add debounced search
    const searchInput = document.getElementById('search') as HTMLInputElement;
    let searchTimeout: NodeJS.Timeout;
    
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.filters.search = searchInput.value;
        this.render();
      }, 500);
    });
  }

  async applyFilters() {
    const categoryFilter = document.getElementById('category-filter') as HTMLSelectElement;
    const typeFilter = document.getElementById('type-filter') as HTMLSelectElement;
    const searchInput = document.getElementById('search') as HTMLInputElement;

    this.filters = {
      category: categoryFilter.value,
      type: typeFilter.value,
      search: searchInput.value
    };

    await this.render();
  }

  async clearFilters() {
    this.filters = {
      category: '',
      type: '',
      search: ''
    };

    await this.render();
  }

  openConnectionModal(skillId: string, providerId: string, skillTitle: string) {
    const modal = document.getElementById('connectionModal') as any;
    const bsModal = new bootstrap.Modal(modal);
    
    document.getElementById('skill-title')!.textContent = skillTitle;
    (document.getElementById('skill-id') as HTMLInputElement).value = skillId;
    (document.getElementById('provider-id') as HTMLInputElement).value = providerId;
    
    bsModal.show();
  }

  async sendConnectionRequest() {
    const saveBtn = document.querySelector('.modal-footer .btn-primary') as HTMLButtonElement;
    const skillId = (document.getElementById('skill-id') as HTMLInputElement).value;
    const providerId = (document.getElementById('provider-id') as HTMLInputElement).value;
    const message = (document.getElementById('message') as HTMLTextAreaElement).value;

    // Show loading state
    LoadingManager.showButton(saveBtn, 'Sending...');

    try {
      const { data, error } = await ConnectionsService.createConnection({
        requester_id: this.currentUser.id,
        provider_id: providerId,
        skill_id: skillId,
        status: 'pending'
      });

      if (error) {
        alert('Error sending connection request: ' + error.message);
        return;
      }

      // Close modal
      const modal = document.getElementById('connectionModal') as any;
      const bsModal = bootstrap.Modal.getInstance(modal);
      bsModal.hide();
      
      // Reset form
      (document.getElementById('connection-form') as HTMLFormElement).reset();
      
      alert('Connection request sent successfully!');
    } catch (error) {
      alert('An unexpected error occurred. Please try again.');
    } finally {
      LoadingManager.hideButton(saveBtn, 'Send Request');
    }
  }
}