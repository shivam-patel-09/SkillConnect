import { HomePage } from '../pages/home';
import { LoginPage } from '../pages/login';
import { RegisterPage } from '../pages/register';
import { ProfilePage } from '../pages/profile';
import { SkillsPage } from '../pages/skills';
import { BrowsePage } from '../pages/browse';
import { ConnectionsPage } from '../pages/connections';
import { AuthService } from '../services/auth';

export class Router {
  private routes: Record<string, () => Promise<void>> = {};

  constructor() {
    this.setupRoutes();
    this.init();
  }

  private setupRoutes() {
    this.routes = {
      '/': () => new HomePage().render(),
      '/login': () => new LoginPage().render(),
      '/register': () => new RegisterPage().render(),
      '/profile': () => this.requireAuth(() => new ProfilePage().render()),
      '/skills': () => this.requireAuth(() => new SkillsPage().render()),
      '/browse': () => this.requireAuth(() => new BrowsePage().render()),
      '/connections': () => this.requireAuth(() => new ConnectionsPage().render()),
    };
  }

  private async requireAuth(callback: () => Promise<void>) {
    const user = await AuthService.getCurrentUser();
    if (!user) {
      this.navigate('/login');
      return;
    }
    return callback();
  }

  private init() {
    // Handle initial route
    this.handleRoute();

    // Handle browser back/forward
    window.addEventListener('popstate', () => {
      this.handleRoute();
    });
  }

  private async handleRoute() {
    const path = window.location.pathname;
    const route = this.routes[path] || this.routes['/'];
    
    try {
      await route();
    } catch (error) {
      console.error('Route error:', error);
      this.navigate('/');
    }
  }

  navigate(path: string) {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    this.handleRoute();
  }
}