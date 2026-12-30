import { TestBed } from '@angular/core/testing';
import type { AuthFormData } from '../../models/form.model';
import { FormComponent } from './form.component';

describe('FormComponent', () => {
  const formData: AuthFormData = {
    header: 'Sign in',
    description: 'Enter your email.',
    button: 'Continue',
    fields: [
      {
        id: 1,
        order: 1,
        frontendSlug: 'email',
        label: 'Email',
        name: 'email',
        type: 'email',
        inputType: 'text',
        validator: '^[^@]+@[^@]+\\.[^@]+$',
        requiredMessage: 'Email is required.',
        required: true,
      },
    ],
    links: [],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComponent],
    }).compileComponents();
  });

  it('emits valid values when the native form is submitted', async () => {
    const fixture = TestBed.createComponent(FormComponent);
    fixture.componentRef.setInput('data', formData);
    fixture.detectChanges();

    const submittedValues: Array<Record<string, string | boolean>> = [];
    fixture.componentInstance.formSubmit.subscribe((values) => submittedValues.push(values));
    fixture.componentInstance.model.set({ email: 'person@example.com' });
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(submittedValues).toEqual([{ email: 'person@example.com' }]);
  });
});
