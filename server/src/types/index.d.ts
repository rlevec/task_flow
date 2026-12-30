import "express-session";

import { QueryResult, QueryResultRow } from "pg";

export type DbResult<T extends QueryResultRow> = QueryResult<T>;

export type HTMLInputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "date"
  | "textarea"
  | "input"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "optionsBuilder"
  | "radioGroup";

export interface SeparateValidator {
  regex: string;
  message: string;
}

export interface Labels {
  value: string;
  isLink?: boolean;
  url?: string;
}

export interface FormField {
  id: string;
  name: string;
  type?: HTMLInputType;
  label?: string;
  frontendSlug?: string;
  order?: number;
  placeholder?: string;
  isPassword?: boolean;
  required?: boolean;
  requiredMessage?: string;
  validator?: string;
  validationMessage?: string;
  min?: string | number;
  max?: string | number;
  options?: string[];
  value?: string | boolean | number | string[];
  description?: string;
  labels?: Labels[];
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

export interface FormConfig {
  header: string;
  description: string;
  button: string;
  fields: FormField[];
  links: FormLink[];
}
