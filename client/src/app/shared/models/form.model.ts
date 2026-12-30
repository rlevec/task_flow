export interface FormFieldLabelPart {
  value: string;
  isLink?: boolean;
  url?: string;
}

export interface SelectOption {
  id: number;
  value: string;
  label: string;
}

export interface SeparateValidator {
  regex: string;
  message: string;
}

export interface FormField {
  id: number;
  order: number;
  frontendSlug: string;
  label: string;
  labels?: FormFieldLabelPart[];
  placeholder?: string;
  name: string;
  type: 'email' | 'password' | 'text' | 'checkbox' | 'select' | string;
  validator: string;
  options?: string[];
  validationMessage?: string;
  requiredMessage: string;
  required: boolean;
  inputType: 'text' | 'number' | 'checkbox' | 'select' | string;
  minLength?: number;
  maxLength?: number;
  isPassword?: boolean;
  separateValidators?: SeparateValidator[];
  validationPills?: boolean;
}

export interface FormLink {
  id: number;
  frontendSlug: string;
  label: string;
  labelWithLink: string;
  route: string;
}

export interface AuthFormData {
  header: string;
  description: string;
  button: string;
  fields: FormField[];
  links: FormLink[];
}

export type DynamicFormValue = string | boolean;
export type DynamicFormModel = Record<string, DynamicFormValue>;
