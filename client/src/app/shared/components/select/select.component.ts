import { Component, input, signal } from '@angular/core';

import { FormField, type FieldState, type FieldTree } from '@angular/forms/signals';
import type { DynamicFieldValue } from '../form/form.component';
import type { FormField as FormFieldType } from '../../models/form.model';
import { lucideUserCog, lucideChevronDown, lucideX } from '@ng-icons/lucide';
import { NgIcon } from '@ng-icons/core';

const FIELD_ICONS = {
  role: lucideUserCog,
  chevronDown: lucideChevronDown,
  x: lucideX,
};

@Component({
  selector: 'select-component',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  imports: [NgIcon],
})
export class SelectComponent {
  field = input.required<FormFieldType>();
  isFormField = input(false);
  fieldNode = input<FieldTree<DynamicFieldValue> | null>(null);
  fieldState = input<FieldState<DynamicFieldValue> | null>(null);
  showFieldIcon = input(false);
  fieldIconSize = input<string>('18');
  removableValue = input<boolean>(false);

  dropdownOpen = signal(false);

  readonly chevronIcon = lucideChevronDown;
  readonly clearIcon = lucideX;

  toggleDropdown(): void {
    this.dropdownOpen.update((current) => !current);
  }

  clearValue(event: MouseEvent): void {
    event.stopPropagation();
    const state = this.fieldState();
    if (state) {
      state.value.set('');
    }
    this.dropdownOpen.set(false);
  }

  selectOption(value: string): void {
    const state = this.fieldState();
    console.log('selectOption called:', value, 'fieldState:', state);
    if (state) {
      state.value.set(value);
      this.dropdownOpen.set(false);
    }
  }

  formSelectedValue(): string {
    const value = this.fieldState()?.value();
    if (value !== undefined && value !== null && value !== '') {
      return String(value);
    }
    return this.field().placeholder ?? 'Please select an option...';
  }

  getFieldIcon(name: string): string | undefined {
    return FIELD_ICONS[name as keyof typeof FIELD_ICONS];
  }

  hasFieldValue(): boolean {
    const value = this.fieldState()?.value();
    return value !== undefined && value !== null && value !== '';
  }
}
