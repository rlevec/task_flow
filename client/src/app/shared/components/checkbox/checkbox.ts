import { Component, input } from '@angular/core';
import { FormField, type FieldState, type FieldTree } from '@angular/forms/signals';
import type { DynamicFieldValue } from '../form/form.component';
import type { FormField as FormFieldType } from '../../models/form.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'checkbox-component',
  standalone: true,
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
  imports: [RouterLink, FormField],
})
export class CheckboxComponent {
  field = input.required<FormFieldType>();
  isFormField = input(false);
  fieldNode = input<FieldTree<DynamicFieldValue> | null>(null);
  fieldState = input<FieldState<DynamicFieldValue> | null>(null);

  asBooleanField(node: FieldTree<DynamicFieldValue>): FieldTree<boolean> {
    return node as unknown as FieldTree<boolean>;
  }
}
