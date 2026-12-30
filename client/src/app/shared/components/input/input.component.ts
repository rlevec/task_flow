import { Component, computed, input, signal } from '@angular/core';
import { FormField, type FieldState, type FieldTree } from '@angular/forms/signals';
import type { DynamicFieldValue } from '../form/form.component';
import type { FormField as FormFieldType } from '../../models/form.model';
import { ButtonComponent } from '../button/button.component';
import { NgIcon } from '@ng-icons/core';
import { lucideEye, lucideEyeOff, lucideLock, lucideMail } from '@ng-icons/lucide';

const PASSWORD_ICONS = {
  on: lucideEye,
  off: lucideEyeOff,
} as const;

const FIELD_ICONS = {
  email: lucideMail,
  password: lucideLock,
};

@Component({
  selector: 'input-component',
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  standalone: true,
  imports: [FormField, ButtonComponent, NgIcon],
})
export class InputComponent {
  field = input.required<FormFieldType>();
  isFormField = input(false);
  fieldNode = input<FieldTree<DynamicFieldValue> | null>(null);
  fieldState = input<FieldState<DynamicFieldValue> | null>(null);
  showFieldIcon = input(false);
  fieldIconSize = input<string>('18');

  passwordToggle = signal(false);

  inputType = computed(() => {
    const current = this.field();
    if (current.isPassword) {
      return this.passwordToggle() ? 'text' : 'password';
    }
    return current.type ?? current.inputType ?? 'text';
  });

  passwordIcon = computed(() => (this.passwordToggle() ? PASSWORD_ICONS.off : PASSWORD_ICONS.on));

  togglePasswordVisibility(): void {
    this.passwordToggle.update((current) => !current);
  }

  asStringField(node: FieldTree<DynamicFieldValue>): FieldTree<string> {
    return node as unknown as FieldTree<string>;
  }

  getFieldIcon(name: string): string | undefined {
    return FIELD_ICONS[name as keyof typeof FIELD_ICONS];
  }

  validationPills = computed(() => {
    const validators = this.field().separateValidators ?? [];
    const validationPills = this.field().validationPills;
    if (!validators.length || !validationPills) {
      return [];
    }

    const state = this.fieldState();
    const value = String(state?.value() ?? '');
    const hasValue = value.length > 0;
    const touched = state?.touched() ?? false;

    return validators.map((v, i) => {
      const passed = hasValue && new RegExp(v.regex).test(value);
      const status: 'valid' | 'invalid' | 'idle' = passed
        ? 'valid'
        : hasValue || touched
          ? 'invalid'
          : 'idle';

      return {
        id: `${i}-${v.regex}`,
        label: v.message ?? `Rule ${i + 1}`,
        status,
      };
    });
  });
}
