import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) control!: FormControl<string>;
  @Input() type = 'text';
  @Input() autocomplete = '';
  @Input() placeholder = '';
  @Input() invalid = false;
  @Input() describedBy: string | null = null;
}
