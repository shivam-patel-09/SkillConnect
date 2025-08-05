import { AuthService } from '../services/auth';
import { LoadingManager } from '../utils/loading';
import { ValidationUtils } from '../utils/validation';

export class LoginPage {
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
                  <h2 class="fw-bold">Welcome Back</h2>
                  <p class="text-muted">Sign in to your account</p>
                </div>
                
                <form id="login-form">
                  <div class="mb-3">
                    <label for="email" class="form-label">Email Address</label>
                    <input type="email" class="form-control" id="email" required>
                    <div class="invalid-feedback"></div>
                  </div>
                  
                  <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <input type="password" class="form-control" id="password" required>
                    <div class="invalid-feedback"></div>
                  </div>
                  
                  <div class="d-grid gap-2">
                    <button type="submit" class="btn btn-primary">Sign In</button>
                  </div>
                </form>
                
                <div class="text-center mt-4">
                  <p class="text-muted">
                    Don't have an account? 
                    <a href="#" onclick="window.router.navigate('/register')" class="text-primary text-decoration-none">
                      Sign up here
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
    const form = document.getElementById('login-form') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleLogin();
    });
  }

  private async handleLogin() {
    const form = document.getElementById('login-form') as HTMLFormElement;
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    // Validate form
    const validation = ValidationUtils.validateForm(
      { email, password },
      { email: ['required', 'email'], password: ['required'] }
    );

    if (!validation.isValid) {
      this.showValidationErrors(validation.errors);
      return;
    }

    // Clear previous errors
    this.clearValidationErrors();

    // Show loading state
    LoadingManager.showButton(submitBtn, 'Signing In...');

    try {
      const { data, error } = await AuthService.signIn(email, password);

      if (error) {
        this.showError(error.message);
        return;
      }

      // Redirect to dashboard
      window.router.navigate('/browse');
    } catch (error) {
      this.showError('An unexpected error occurred. Please try again.');
    } finally {
      LoadingManager.hideButton(submitBtn, 'Sign In');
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
      if (feedback) feedback.textContent = '';
    });
  }

  private showError(message: string) {
    const form = document.getElementById('login-form');
    if (!form) return;

    const existingAlert = form.querySelector('.alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = 'alert alert-danger';
    alert.textContent = message;
    
    form.insertBefore(alert, form.firstChild);
  }
}