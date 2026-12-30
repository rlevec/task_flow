import { Component, computed, input, output } from '@angular/core';
import { IconType, NgIcon } from '@ng-icons/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'button-component',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  imports: [NgIcon],
})
export class ButtonComponent {
  title = input('');
  ariaLabel = input('');
  ariaExpanded = input<boolean | undefined>(undefined);
  variant = input<ButtonVariant>('primary');
  type = input<ButtonType>('button');
  size = input<ButtonSize>('md');
  disabled = input<boolean>(false);
  icon = input<IconType | undefined>(undefined);
  iconSize = input<string>('16');
  iconColor = input<string>('currentColor');
  tooltip = input<string | undefined>(undefined);

  clicked = output<MouseEvent>();

  protected readonly buttonClasses = computed(() => {
    const classes = ['btn', `btn--${this.variant()}`];

    if (this.size() !== 'md') {
      classes.push(`btn--${this.size()}`);
    }

    return classes.join(' ');
  });

  protected handleClick(event: MouseEvent): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }
}
