import { AuthService } from '../services/auth';
import { supabase } from '../config/supabase';
import { LoadingManager } from '../utils/loading';
import { ValidationUtils } from '../utils/validation';

export class ProfilePage {
  private currentUser: any = null;
  private userProfile: any = null;

  async render() {
    await this.loadUserData();
    
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
      <div class="container py-5">
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <div class="card border-0 shadow">
              <div class="card-body p-5">
                <div class="text-center mb-4">
                  <h2 class="fw-bold">My Profile</h2>
                  <p class="text-muted">Update your profile information</p>
                </div>
                
                <form id="profile-form">
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="name" class="form-label">Full Name</label>
                      <input type="text" class="form-control" id="name" value="${this.userProfile?.name || ''}" required>
                      <div class="invalid-feedback"></div>
                    </div>
                    
                    <div class="col-md-6 mb-3">
                      <label for="email" class="form-label">Email Address</label>
                      <input type="email" class="form-control" id="email" value="${this.currentUser?.email || ''}" disabled>
                    </div>
                  </div>
                  
                  <div class="mb-3">
                    <label for="bio" class="form-label">Bio</label>
                    <textarea class="form-control" id="bio" rows="4" placeholder="Tell us about yourself and your skills...">${this.userProfile?.bio || ''}</textarea>
                  </div>
                  
                  <div class="mb-3">
                    <label for="image_url" class="form-label">Profile Image URL</label>
                    <input type="url" class="form-control" id="image_url" value="${this.userProfile?.image_url || ''}" placeholder="https://example.com/your-image.jpg">
                    <div class="form-text">Enter a URL to your profile image</div>
                  </div>
                  
                  <div class="d-grid gap-2">
                    <button type="submit" class="btn btn-primary">Update Profile</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.setupEventListeners();
  }

  private async loadUserData() {
    this.currentUser = await AuthService.getCurrentUser();
    
    if (this.currentUser) {
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('id', this.currentUser.id)
        .single();
      
      this.userProfile = data;
    }
  }

  private setupEventListeners() {
    const form = document.getElementById('profile-form') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleUpdateProfile();
    });
  }

  private async handleUpdateProfile() {
    const form = document.getElementById('profile-form') as HTMLFormElement;
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const bio = (document.getElementById('bio') as HTMLTextAreaElement).value;
    const image_url = (document.getElementById('image_url') as HTMLInputElement).value;

    // Validate form
    const validation = ValidationUtils.validateForm(
      { name },
      { name: ['required'] }
    );

    if (!validation.isValid) {
      this.showValidationErrors(validation.errors);
      return;
    }

    // Clear previous errors
    this.clearValidationErrors();

    // Show loading state
    LoadingManager.showButton(submitBtn, 'Updating...');

    try {
      const { data, error } = await AuthService.updateProfile(this.currentUser.id, {
        name,
        bio: bio || null,
        image_url: image_url || null
      });

      if (error) {
        this.showError(error.message);
        return;
      }

      this.showSuccess('Profile updated successfully!');
      this.userProfile = data;
    } catch (error) {
      this.showError('An unexpected error occurred. Please try again.');
    } finally {
      LoadingManager.hideButton(submitBtn, 'Update Profile');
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
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
      input.classList.remove('is-invalid');
      const feedback = input.nextElementSibling as HTMLElement;
      if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = '';
      }
    });
  }

  private showError(message: string) {
    const form = document.getElementById('profile-form');
    if (!form) return;

    const existingAlert = form.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = message;
    
    form.insertBefore(alert, form.firstChild);
  }

  private showSuccess(message: string) {
    const form = document.getElementById('profile-form');
    if (!form) return;

    const existingAlert = form.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.textContent = message;
    
    form.insertBefore(alert, form.firstChild);
  }
}