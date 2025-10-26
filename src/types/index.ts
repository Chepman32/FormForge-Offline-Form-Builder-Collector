export * from './navigation';

// Field Types
export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'phone'
  | 'date'
  | 'time'
  | 'datetime'
  | 'photo'
  | 'signature'
  | 'checkbox'
  | 'radio'
  | 'select'
  | 'rating'
  | 'slider'
  | 'switch';

// Validation Rules
export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'pattern' | 'email' | 'phone' | 'url';
  value?: any;
  message?: string;
}

// Field Options
export interface FieldOption {
  label: string;
  value: string;
}

// Export Types
export type ExportFormat = 'csv' | 'json' | 'pdf';

// IAP Product Types
export interface IAPProduct {
  productId: string;
  title: string;
  description: string;
  price: string;
  type: 'consumable' | 'non-consumable' | 'subscription';
}
