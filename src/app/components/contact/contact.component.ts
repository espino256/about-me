import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'role': 'region',
    'aria-label': 'Contact section'
  }
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submitSuccess = signal(false);
  submitError = signal(false);

  get nameErrors() {
    const control = this.contactForm.get('name');
    if (!control || (!control.dirty && !control.touched)) return '';
    if (control.hasError('required')) return 'Name is required';
    if (control.hasError('minlength')) return 'Name must be at least 2 characters';
    return '';
  }

  get emailErrors() {
    const control = this.contactForm.get('email');
    if (!control || (!control.dirty && !control.touched)) return '';
    if (control.hasError('required')) return 'Email is required';
    if (control.hasError('email')) return 'Please enter a valid email';
    return '';
  }

  get messageErrors() {
    const control = this.contactForm.get('message');
    if (!control || (!control.dirty && !control.touched)) return '';
    if (control.hasError('required')) return 'Message is required';
    if (control.hasError('minlength')) return 'Message must be at least 10 characters';
    return '';
  }

  submit() {
    if (this.contactForm.valid) {
      // Simulate form submission
      console.log('Form submitted:', this.contactForm.value);
      this.submitSuccess.set(true);
      this.submitError.set(false);

      // Reset form
      this.contactForm.reset();

      // Clear success message after 5 seconds
      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 5000);
    } else {
      this.submitError.set(true);
      this.submitSuccess.set(false);

      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }
}
