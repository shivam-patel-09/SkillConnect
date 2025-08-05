import { AuthService } from '../services/auth';
import { SkillsService } from '../services/skills';

export class HomePage {
  async render() {
    const user = await AuthService.getCurrentUser();
    const { data: recentSkills } = await SkillsService.getSkills();
    
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
      <!-- Hero Section -->
      <section class="hero-section bg-primary text-white py-5">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6">
              <h1 class="display-4 fw-bold mb-4">Connect. Learn. Grow.</h1>
              <p class="lead mb-4">
                Join our community of skilled individuals sharing knowledge and building connections. 
                Offer your expertise or find the skills you need.
              </p>
              ${!user ? `
                <div class="d-flex gap-3">
                  <a href="#" onclick="window.router.navigate('/register')" class="btn btn-light btn-lg">
                    Get Started
                  </a>
                  <a href="#" onclick="window.router.navigate('/login')" class="btn btn-outline-light btn-lg">
                    Sign In
                  </a>
                </div>
              ` : `
                <div class="d-flex gap-3">
                  <a href="#" onclick="window.router.navigate('/browse')" class="btn btn-light btn-lg">
                    Browse Skills
                  </a>
                  <a href="#" onclick="window.router.navigate('/skills')" class="btn btn-outline-light btn-lg">
                    Manage Skills
                  </a>
                </div>
              `}
            </div>
            <div class="col-lg-6 text-center">
              <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600" 
                   alt="People collaborating" class="img-fluid rounded shadow" 
                   style="max-height: 400px; object-fit: cover;">
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-5">
        <div class="container">
          <div class="row text-center mb-5">
            <div class="col-lg-8 mx-auto">
              <h2 class="fw-bold mb-3">How SkillConnect Works</h2>
              <p class="lead text-muted">
                Three simple steps to start your skill exchange journey
              </p>
            </div>
          </div>
          
          <div class="row g-4">
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style="width: 80px; height: 80px;">
                    <i class="fas fa-user-plus text-white" style="font-size: 2rem;"></i>
                  </div>
                  <h5 class="fw-bold mb-3">Create Your Profile</h5>
                  <p class="text-muted">
                    Sign up and showcase your skills and expertise. Let others know what you can offer.
                  </p>
                </div>
              </div>
            </div>
            
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style="width: 80px; height: 80px;">
                    <i class="fas fa-handshake text-white" style="font-size: 2rem;"></i>
                  </div>
                  <h5 class="fw-bold mb-3">Connect & Exchange</h5>
                  <p class="text-muted">
                    Browse skills, make connections, and start meaningful exchanges with fellow learners.
                  </p>
                </div>
              </div>
            </div>
            
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                  <div class="bg-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style="width: 80px; height: 80px;">
                    <i class="fas fa-star text-white" style="font-size: 2rem;"></i>
                  </div>
                  <h5 class="fw-bold mb-3">Rate & Review</h5>
                  <p class="text-muted">
                    Share your experience and help build a trusted community of skill sharers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Recent Skills Section -->
      ${recentSkills && recentSkills.length > 0 ? `
        <section class="py-5 bg-light">
          <div class="container">
            <div class="row mb-4">
              <div class="col-lg-8 mx-auto text-center">
                <h2 class="fw-bold mb-3">Recent Skills</h2>
                <p class="lead text-muted">
                  Discover what our community members are sharing
                </p>
              </div>
            </div>
            
            <div class="row g-4">
              ${recentSkills.slice(0, 6).map(skill => `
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
                      <h5 class="card-title">${skill.title}</h5>
                      <p class="card-text text-muted small">${skill.description.substring(0, 100)}...</p>
                      <div class="d-flex justify-content-between align-items-center">
                        <span class="badge bg-${skill.type === 'offer' ? 'success' : 'primary'}">${skill.type}</span>
                        <small class="text-muted">${new Date(skill.created_at).toLocaleDateString()}</small>
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
            
            <div class="text-center mt-4">
              <a href="#" onclick="window.router.navigate('/browse')" class="btn btn-primary">
                View All Skills
              </a>
            </div>
          </div>
        </section>
      ` : ''}

      <!-- CTA Section -->
      <section class="py-5 bg-primary text-white">
        <div class="container">
          <div class="row text-center">
            <div class="col-lg-8 mx-auto">
              <h2 class="fw-bold mb-3">Ready to Start Your Journey?</h2>
              <p class="lead mb-4">
                Join thousands of learners and experts sharing knowledge every day.
              </p>
              ${!user ? `
                <a href="#" onclick="window.router.navigate('/register')" class="btn btn-light btn-lg">
                  Join SkillConnect Today
                </a>
              ` : `
                <a href="#" onclick="window.router.navigate('/browse')" class="btn btn-light btn-lg">
                  Start Exploring
                </a>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }
}