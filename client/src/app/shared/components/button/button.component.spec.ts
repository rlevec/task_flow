import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NgIcon } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<ButtonComponent>;
  let component: ButtonComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const getButton = (): HTMLButtonElement => fixture.nativeElement.querySelector('button');

  it('creates with default inputs and classes', () => {
    const btn = getButton();

    expect(component).toBeTruthy();
    expect(btn.type).toBe('button');
    expect(btn.disabled).toBe(false);
    expect(btn.className).toBe('btn btn--primary');
  });

  it.each(['primary', 'secondary', 'ghost', 'danger', 'success'] as const)(
    'applies variant class for %s',
    (variant) => {
      fixture.componentRef.setInput('variant', variant);
      fixture.detectChanges();

      expect(getButton().classList.contains(`btn--${variant}`)).toBe(true);
    },
  );

  it('omits size class for md and adds size class for sm and lg', () => {
    const btn = getButton();
    expect(btn.classList.contains('btn--md')).toBe(false);

    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    expect(btn.classList.contains('btn--sm')).toBe(true);

    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(btn.classList.contains('btn--sm')).toBe(false);
    expect(btn.classList.contains('btn--lg')).toBe(true);
  });

  it('sets button type, title, and aria attributes', () => {
    fixture.componentRef.setInput('type', 'submit');
    fixture.componentRef.setInput('title', 'Save changes');
    fixture.componentRef.setInput('ariaLabel', 'Save');
    fixture.componentRef.setInput('ariaExpanded', true);
    fixture.detectChanges();

    const btn = getButton();
    expect(btn.type).toBe('submit');
    expect(btn.title).toBe('Save changes');
    expect(btn.getAttribute('aria-label')).toBe('Save');
    expect(btn.getAttribute('aria-expanded')).toBe('true');
  });

  it('emits clicked with MouseEvent when enabled', () => {
    const spy = vi.fn();
    component.clicked.subscribe(spy);

    const btn = getButton();
    btn.click();

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBeInstanceOf(MouseEvent);
  });

  it('does not emit clicked when disabled', () => {
    const spy = vi.fn();
    component.clicked.subscribe(spy);

    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const btn = getButton();
    expect(btn.disabled).toBe(true);

    btn.click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('passes icon, size, and color inputs to NgIcon', () => {
    fixture.componentRef.setInput('icon', lucideX);
    fixture.componentRef.setInput('iconSize', '18');
    fixture.componentRef.setInput('iconColor', 'var(--color-text-muted)');
    fixture.detectChanges();

    const iconDebug = fixture.debugElement.query(By.directive(NgIcon));
    expect(iconDebug).not.toBeNull();

    const iconInstance = iconDebug.componentInstance as NgIcon;
    expect(iconInstance.svg()).toBe(lucideX);
    expect(iconInstance.size()).toBe('18px');
    expect(iconInstance.color()).toBe('var(--color-text-muted)');
  });
});
