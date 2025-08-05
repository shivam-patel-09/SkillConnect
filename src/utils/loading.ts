export class LoadingManager {
  private static loadingElements = new Map<string, HTMLElement>();

  static show(elementId: string) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.add('loading');
      element.innerHTML = `
        <div class="d-flex justify-content-center align-items-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      `;
    }
  }

  static hide(elementId: string) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.remove('loading');
    }
  }

  static showButton(button: HTMLButtonElement, text: string = 'Loading...') {
    button.disabled = true;
    button.innerHTML = `
      <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      ${text}
    `;
  }

  static hideButton(button: HTMLButtonElement, originalText: string) {
    button.disabled = false;
    button.innerHTML = originalText;
  }
}