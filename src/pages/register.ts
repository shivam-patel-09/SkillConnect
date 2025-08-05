import { AuthService } from '../services/auth';
import { LoadingManager } from '../utils/loading';
import { ValidationUtils } from '../utils/validation';

export class RegisterPage {
  async render() {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    mainContent.innerHTML = `
      <div class="container py-5">
        <div class="row justify-content-center">
          <div class="col-md-6 col-lg-4">
            <div class="card border-0 shadow">
              <div class="card-body p-5">
                <div class="text-center mb-4">
                  <h2 class="fw-bold">Join SkillConnect</h2>
                  <p class="text-muted">Create your account and start sharing skills</p>
                </div>
                
                <form id="register-form">
                  <div class="mb-3">
                    <label for="name" class="form-label">Full Name</label>
                    <input type="text" class="form-control" id="name" required>
                    <div class="invalid-feedback"></div>
                  </div>
                  
                  <div class="mb-3">
                    <label for="email" class="form-label">Email Address</label>
                    <input type="email" class="form-control" id="email" required>
                    <div class="invalid-feedback"></div>
                  </div>
                  
                  <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <input type="password" class="form-control" id="password" required>
                    <div class="invalid-feedback"></div>
                    <div class="form-text">Password must be at least 6 characters long</div>
                  </div>
                  
                  <div class="mb-3">
                    <label for="confirmPassword" class="form-label">Confirm Password</label>
                    <input type="password" class="form-control" id="confirmPassword" required>
                    <div class="invalid-feedback"></div>
                  </div>
                  
                  <div class="d-grid gap-2">
                    <button type="submit" class="btn btn-primary">Create Account</button>
                  </div>
                </form>
                
                <div class="text-center mt-4">
                  <p class="text-muted">
                    Already have an account? 
                    <a href="#" onclick="window.router.navigate('/login')" class="text-primary text-decoration-none">
                      Sign in here
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.setupEventListeners();
  }

  private setupEventListeners() {
    const form = document.getElementById('register-form') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleRegister();
    });
  }

  private async handleRegister() {
    const form = document.getElementById('register-form') as HTMLFormElement;
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;
    const confirmPassword = (document.getElementById('confirmPassword') as HTMLInputElement).value;

    // Validate form
    const validation = ValidationUtils.validateForm(
      { name, email, password },
      { name: ['required'], email: ['required', 'email'], password: ['required', 'password'] }
    );

    if (!validation.isValid) {
      this.showValidationErrors(validation.errors);
      return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      this.showValidationErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    // Clear previous errors
    this.clearValidationErrors();

    // Show loading state
    LoadingManager.showButton(submitBtn, 'Creating Account...');

    try {
      const { data, error } = await AuthService.signUp(email, password, name);

      if (error) {
        this.showError(error.message);
        return;
      }

      // Show success message
      this.showSuccess('Account created successfully! You can now sign in.');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.router.navigate('/login');
      }, 2000);
    } catch (error) {
      this.showError('An unexpected error occurred. Please try again.');
    } finally {
      LoadingManager.hideButton(submitBtn, 'Create Account');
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
    const form = document.getElementById('register-form');
    if (!form) return;

    const existingAlert = form.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = message;
    
    form.insertBefore(alert, form.firstChild);
  }

  private showSuccess(message: string) {
    const form = document.getElementById('register-form');
    if (!form) return;

    const existingAlert = form.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.textContent = message;
    
    form.insertBefore(alert, form.firstChild);
  }
}