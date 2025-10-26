/**
 * Validation Utilities
 * Form field validation logic
 */

import {ValidationRule} from '@types';

export class ValidationService {
  static validateField(value: string, rules?: string): {isValid: boolean; error?: string} {
    if (!rules) return {isValid: true};

    try {
      const parsedRules: ValidationRule[] = JSON.parse(rules);

      for (const rule of parsedRules) {
        const result = this.applyRule(value, rule);
        if (!result.isValid) {
          return result;
        }
      }

      return {isValid: true};
    } catch (error) {
      console.error('Failed to parse validation rules:', error);
      return {isValid: true};
    }
  }

  private static applyRule(
    value: string,
    rule: ValidationRule,
  ): {isValid: boolean; error?: string} {
    switch (rule.type) {
      case 'required':
        if (!value || value.trim() === '') {
          return {isValid: false, error: rule.message || 'This field is required'};
        }
        break;

      case 'min':
        if (value.length < rule.value) {
          return {
            isValid: false,
            error: rule.message || `Minimum ${rule.value} characters required`,
          };
        }
        break;

      case 'max':
        if (value.length > rule.value) {
          return {
            isValid: false,
            error: rule.message || `Maximum ${rule.value} characters allowed`,
          };
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return {isValid: false, error: rule.message || 'Invalid email address'};
        }
        break;

      case 'phone':
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
          return {isValid: false, error: rule.message || 'Invalid phone number'};
        }
        break;

      case 'url':
        try {
          new URL(value);
        } catch {
          return {isValid: false, error: rule.message || 'Invalid URL'};
        }
        break;

      case 'pattern':
        if (rule.value) {
          const regex = new RegExp(rule.value);
          if (!regex.test(value)) {
            return {isValid: false, error: rule.message || 'Invalid format'};
          }
        }
        break;
    }

    return {isValid: true};
  }
}
