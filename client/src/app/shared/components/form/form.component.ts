import {
  Component,
  input,
  signal,
  OnInit,
  output,
  inject,
  Injector,
  runInInjectionContext,
} from '@angular/core';
import {
  form,
  FormRoot,
  required,
  pattern,
  FieldTree,
  submit,
  minLength,
  maxLength,
  validateTree,
  type SchemaPath,
  PathKind,
} from '@angular/forms/signals';
import type { AuthFormData } from '../../models/form.model';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../button/button.component';
import { InputComponent } from '../input/input.component';
import { CheckboxComponent } from '../checkbox/checkbox';
import { SelectComponent } from '../select/select.component';

type DynamicFormModel = Record<string, string | boolean>;
type FormFieldConfig = AuthFormData['fields'][number];
export type DynamicFieldValue = string | boolean;

@Component({
  standalone: true,
  selector: 'form-component',
  imports: [
    FormRoot,
    RouterLink,
    ButtonComponent,
    InputComponent,
    CheckboxComponent,
    SelectComponent,
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
})
export class FormComponent implements OnInit {
  private readonly injector = inject(Injector);

  data = input.required<AuthFormData>();
  busy = input(false);
  formSubmit = output<DynamicFormModel>();
  model = signal<DynamicFormModel>({});
  dynamicForm!: FieldTree<DynamicFormModel>;

  ngOnInit() {
    const modelData: DynamicFormModel = {};
    const fields = this.data().fields;

    for (const field of fields) {
      if (this.isSelect(field) && field.required && field.options?.length) {
        modelData[field.name] = field.options?.[0] ?? '';
      } else {
        modelData[field.name] = this.isCheckbox(field) ? false : '';
      }
    }

    this.model.set(modelData);

    const confirmField = fields.find((f) => f.name.toLowerCase().includes('confirm'));

    const passwordField = confirmField
      ? this.findMatchingPasswordField(fields, confirmField)
      : undefined;

    this.dynamicForm = runInInjectionContext(this.injector, () =>
      form(this.model, (path) => {
        for (const field of fields) {
          const fieldPath = path[field.name];
          const checkbox = this.isCheckbox(field);
          const selectField = this.isSelect(field);
          const isSeparateValidator =
            Array.isArray(field.separateValidators) && field.separateValidators.length > 0;

          if (field.required) {
            required(fieldPath, {
              message: field.requiredMessage ?? 'This field is required',
            });
          }

          if (!checkbox && !selectField) {
            const stringPath = fieldPath as unknown as SchemaPath<string, 1, PathKind.Child>;

            if (field.minLength) {
              minLength(stringPath, field.minLength, {
                message: `Must be at least ${field.minLength} characters`,
              });
            }

            if (field.maxLength) {
              maxLength(stringPath, field.maxLength, {
                message: `Must be at most ${field.maxLength} characters`,
              });
            }

            if (field.validator && !isSeparateValidator) {
              pattern(stringPath, new RegExp(field.validator), {
                message: field.validationMessage ?? 'Invalid value',
              });
            }

            if (isSeparateValidator) {
              const validators = field.separateValidators || [];

              for (let i = 0; i < validators.length; i++) {
                const validator = validators[i];

                if (validator) {
                  pattern(stringPath, new RegExp(validator.regex), {
                    message: validator.message ?? `Invalid validator ${i + 1}`,
                  });
                }
              }
            }
          }

          if (selectField && field.options?.length) {
            const allowedValues = new Set(field.options.map((o) => o));

            validateTree(path, (ctx) => {
              const currentValue = String(ctx.valueOf(fieldPath) ?? '');
              if (!currentValue) {
                return [];
              }

              if (!allowedValues.has(currentValue)) {
                return [
                  {
                    kind: 'invalidOption',
                    fieldTree: ctx.fieldTreeOf(fieldPath),
                    message: field.validationMessage ?? 'Please select a valid option.',
                  },
                ];
              }

              return [];
            });
          }
        }

        if (confirmField && passwordField) {
          const passwordPath = path[passwordField.name];
          const confirmPath = path[confirmField.name];

          validateTree(path, (ctx) => {
            const passwordValue = String(ctx.valueOf(passwordPath) ?? '');
            const confirmValue = String(ctx.valueOf(confirmPath) ?? '');

            if (!confirmValue) {
              return [];
            }

            if (passwordValue !== confirmValue) {
              return [
                {
                  kind: 'passwordMismatch',
                  fieldTree: ctx.fieldTreeOf(confirmPath),
                  message: confirmField.validationMessage ?? 'Passwords do not match.',
                },
              ];
            }

            return [];
          });
        }
      }),
    );
  }

  asStringField(node: FieldTree<DynamicFieldValue>): FieldTree<string> {
    return node as unknown as FieldTree<string>;
  }

  asBooleanField(node: FieldTree<DynamicFieldValue>): FieldTree<boolean> {
    return node as unknown as FieldTree<boolean>;
  }

  isCheckbox(field: FormFieldConfig): boolean {
    return field.type === 'checkbox' || field.inputType === 'checkbox';
  }

  isSelect(field: FormFieldConfig): boolean {
    return field.type === 'select' || field.inputType === 'select';
  }

  getFieldNode<TValue extends DynamicFieldValue = DynamicFieldValue>(
    name: string,
  ): FieldTree<TValue> | undefined {
    const tree = this.dynamicForm as unknown as Record<
      string,
      FieldTree<DynamicFieldValue> | undefined
    >;
    return tree[name] as FieldTree<TValue> | undefined;
  }

  private findMatchingPasswordField(fields: AuthFormData['fields'], confirmField: FormFieldConfig) {
    const normalizedConfirm = confirmField.name.toLowerCase();
    const basePrefix = normalizedConfirm
      .replace(/confirm_?password|password_?confirmation|confirm/g, '')
      .replace(/^_+|_+$/g, '');

    return (
      fields.find(
        (f) =>
          f.name !== confirmField.name &&
          !f.name.toLowerCase().includes('confirm') &&
          (f.type === 'password' || f.isPassword) &&
          (basePrefix
            ? f.name.toLowerCase().startsWith(basePrefix)
            : f.name.toLowerCase().includes('password')),
      ) ??
      fields.find(
        (f) =>
          f.name !== confirmField.name &&
          !f.name.toLowerCase().includes('confirm') &&
          (f.type === 'password' || f.isPassword),
      )
    );
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const state = this.dynamicForm();
    if (state.invalid() || state.pending() || state.submitting()) {
      return;
    }

    await submit(this.dynamicForm, async () => {
      const values = this.model();
      this.formSubmit.emit(values);
    });
  }
}
