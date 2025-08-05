import { AuthService } from '../services/auth';
import { SkillsService } from '../services/skills';
import { SKILL_CATEGORIES } from '../config/supabase';
import { LoadingManager } from '../utils/loading';
import { ValidationUtils } from '../utils/validation';

export class SkillsPage {
  private currentUser: any = null;
  private userSkills: any[] = [];

  async render() {
    await this.loadData();
    
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
      <div class="container py-5">
        <div class="row">
          <div class="col-lg-10 mx-auto">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h2 class="fw-bold">My Skills</h2>
              <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#skillModal">
                Add New Skill
              </button>
            </div>
            
            <div class="row g-4" id="skills-container">
              ${this.userSkills.length === 0 ? `
                <div class="col-12">
                  <div class="card border-0 shadow-sm">
                    <div class="card-body text-center py-5">
                      <h5 class="text-muted">No skills added yet</h5>
                      <p class="text-muted">Start by adding your first skill!</p>
                      <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#skillModal">
                        Add Your First Skill
                      </button>
                    </div>
                  </div>
                </div>
              ` : this.renderSkills()}
            </div>
          </div>
        </div>
      </div>
      
      ${this.renderSkillModal()}
    `;

    this.setupEventListeners();
  }

  private async loadData() {
    this.currentUser = await AuthService.getCurrentUser();
    
    if (this.currentUser) {
      const { data } = await SkillsService.getUserSkills(this.currentUser.id);
      this.userSkills = data || [];
    }
  }

  private renderSkills() {
    return this.userSkills.map(skill => `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <span class="badge bg-${skill.type === 'offer' ? 'success' : 'primary'}">${skill.type}</span>
              <div class="dropdown">
                <button class="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  <i class="fas fa-ellipsis-v"></i>
                </button>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#" onclick="window.skillsPage.editSkill('${skill.id}')">Edit</a></li>
                  <li><a class="dropdown-item text-danger" href="#" onclick="window.skillsPage.deleteSkill('${skill.id}')">Delete</a></li>
                </ul>
              </div>
            </div>
            <h5 class="card-title">${skill.title}</h5>
            <p class="card-text text-muted">${skill.description}</p>
            <div class="mt-auto">
              <small class="text-muted">${skill.category}</small>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <span class="badge bg-${skill.status === 'active' ? 'success' : 'secondary'}">${skill.status}</span>
                <small class="text-muted">${new Date(skill.created_at).toLocaleDateString()}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  private renderSkillModal() {
    return `
      <div class="modal fade" id="skillModal" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Add New Skill</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <form id="skill-form">
                <div class="mb-3">
                  <label for="type" class="form-label">Type</label>
                  <select class="form-select" id="type" required>
                    <option value="">Select type</option>
                    <option value="offer">Offer - I can teach this</option>
                    <option value="request">Request - I want to learn this</option>
                  </select>
                  <div class="invalid-feedback"></div>
                </div>
                
                <div class="mb-3">
                  <label for="title" class="form-label">Title</label>
                  <input type="text" class="form-control" id="title" required>
                  <div class="invalid-feedback"></div>
                </div>
                
                <div class="mb-3">
                  <label for="category" class="form-label">Category</label>
                  <select class="form-select" id="category" required>
                    <option value="">Select category</option>
                    ${SKILL_CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                  </select>
                  <div class="invalid-feedback"></div>
                </div>
                
                <div class="mb-3">
                  <label for="description" class="form-label">Description</label>
                  <textarea class="form-control" id="description" rows="4" required></textarea>
                  <div class="invalid-feedback"></div>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn btn-primary" onclick="window.skillsPage.saveSkill()">Save Skill</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private setupEventListeners() {
    // Make this instance available globally for modal callbacks
    (window as any).skillsPage = this;
  }

  async saveSkill() {
    const form = document.getElementById('skill-form') as HTMLFormElement;
    const saveBtn = document.querySelector('.modal-footer .btn-primary') as HTMLButtonElement;
    
    const type = (document.getElementById('type') as HTMLSelectElement).value;
    const title = (document.getElementById('title') as HTMLInputElement).value;
    const category = (document.getElementById('category') as HTMLSelectElement).value;
    const description = (document.getElementById('description') as HTMLTextAreaElement).value;

    // Validate form
    const validation = ValidationUtils.validateForm(
      { type, title, category, description },
      { type: ['required'], title: ['required'], category: ['required'], description: ['required'] }
    );

    if (!validation.isValid) {
      this.showValidationErrors(validation.errors);
      return;
    }

    // Clear previous errors
    this.clearValidationErrors();

    // Show loading state
    LoadingManager.showButton(saveBtn, 'Saving...');

    try {
      const { data, error } = await SkillsService.createSkill({
        user_id: this.currentUser.id,
        type,
        title,
        category,
        description,
        status: 'active'
      });

      if (error) {
        this.showError(error.message);
        return;
      }

      // Close modal and refresh
      const modal = document.getElementById('skillModal') as any;
      const bsModal = bootstrap.Modal.getInstance(modal);
      bsModal.hide();
      
      form.reset();
      this.render();
    } catch (error) {
      this.showError('An unexpected error occurred. Please try again.');
    } finally {
      LoadingManager.hideButton(saveBtn, 'Save Skill');
    }
  }

  async deleteSkill(skillId: string) {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const { error } = await SkillsService.deleteSkill(skillId);
      
      if (error) {
        alert('Error deleting skill: ' + error.message);
        return;
      }

      this.render();
    } catch (error) {
      alert('An unexpected error occurred. Please try again.');
    }
  }

  private showValidationErrors(errors: Record<string, string>) {
    Object.entries(errors).forEach(([field, message]) => {
      const input = document.getElementById(field) as HTMLInputElement;
      const feedback = input.nextElementSibling as HTMLElement;
      
      input.classList.add('is-invalid');
      feedback.textContent = message;
    });
  }

  private clearValidationErrors() {
    const inputs = document.querySelectorAll('#skill-form .form-control, #skill-form .form-select');
    inputs.forEach(input => {
      input.classList.remove('is-invalid');
      const feedback = input.nextElementSibling as HTMLElement;
      if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = '';
      }
    });
  }

  private showError(message: string) {
    const modalBody = document.querySelector('.modal-body');
    if (!modalBody) return;

    const existingAlert = modalBody.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = message;
    
    modalBody.insertBefore(alert, modalBody.firstChild);
  }
}