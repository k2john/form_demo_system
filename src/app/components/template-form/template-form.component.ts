import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './template-form.component.html'
})
export class TemplateFormComponent {
  success = false;
  failed = false;

  submit(form: NgForm) {
    this.success = form.control.valid;
    this.failed = form.control.invalid;
  }
}
