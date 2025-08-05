export class ValidationUtils {
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePassword(password: string): { isValid: boolean; message: string } {
    if (password.length < 6) {
      return { isValid: false, message: 'Password must be at least 6 characters long' };
    }
    return { isValid: true, message: '' };
  }

  static validateRequired(value: string, fieldName: string): { isValid: boolean; message: string } {
    if (!value.trim()) {
      return { isValid: false, message: `${fieldName} is required` };
    }
    return { isValid: true, message: '' };
  }

  static validateForm(formData: Record<string, any>, rules: Record<string, string[]>): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};
    let isValid = true;

    Object.entries(rules).forEach(([field, ruleList]) => {
      const value = formData[field];
      
      ruleList.forEach(rule => {
        if (rule === 'required') {
          const validation = this.validateRequired(value, field);
          if (!validation.isValid) {
            errors[field] = validation.message;
            isValid = false;
          }
        } else if (rule === 'email') {
          if (value && !this.validateEmail(value)) {
            errors[field] = 'Please enter a valid email address';
            isValid = false;
          }
        } else if (rule === 'password') {
          const validation = this.validatePassword(value);
          if (!validation.isValid) {
            errors[field] = validation.message;
            isValid = false;
          }
        }
      });
    });

    return { isValid, errors };
  }
}