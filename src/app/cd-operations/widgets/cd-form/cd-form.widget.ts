import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextarea } from 'primeng/inputtextarea';
import { ButtonModule } from 'primeng/button';

import { Cd } from '../../../shared/models/cd.model';

@Component({
  selector: 'app-cd-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    CardModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    InputTextarea,
    ButtonModule
  ],
  templateUrl: './cd-form.widget.html',
  styleUrl: './cd-form.widget.scss'
})
export class CdFormWidget implements OnInit {
  @Input() cd?: Cd;
  @Input() mode: 'create' | 'edit' = 'create';
  @Input() showActions = true;
  @Input() submitButtonLabel?: string;
  @Input() cancelButtonLabel?: string;

  @Output() formSubmit = new EventEmitter<Cd>();
  @Output() formCancel = new EventEmitter<void>();

  cdForm!: FormGroup;
  genres: { label: string; value: string }[] = [
    { label: 'Pop', value: 'Pop' },
    { label: 'Rock', value: 'Rock' },
    { label: 'Jazz', value: 'Jazz' },
    { label: 'Classical', value: 'Classical' },
    { label: 'Hip Hop', value: 'Hip Hop' },
    { label: 'Electronic', value: 'Electronic' },
    { label: 'Country', value: 'Country' },
    { label: 'R&B', value: 'R&B' },
    { label: 'Metal', value: 'Metal' },
    { label: 'Other', value: 'Other' }
  ];
  maxYear = new Date().getFullYear() + 1;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    if (this.cd) {
      this.cdForm.patchValue(this.cd);
    }
  }

  private initForm(): void {
    this.cdForm = this.fb.group({
      id: [''],
      title: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
      artist: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1900), Validators.max(this.maxYear)]],
      genre: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0), Validators.max(9999)]],
      coverImage: ['', Validators.pattern(/^https?:\/\/.+/)],
      description: ['', Validators.maxLength(500)]
    });
  }

  onSubmit(): void {
    if (this.cdForm.valid) {
      const formValue = this.cdForm.value;

      // Generate ID if creating new CD
      if (this.mode === 'create' && !formValue.id) {
        formValue.id = this.generateId();
      }

      // Set default cover image if not provided
      if (!formValue.coverImage) {
        formValue.coverImage = `https://via.placeholder.com/200x200?text=${encodeURIComponent(formValue.title)}`;
      }

      this.formSubmit.emit(formValue);
    } else {
      this.markFormGroupTouched(this.cdForm);
    }
  }

  onCancel(): void {
    this.formCancel.emit();
  }

  onReset(): void {
    if (this.cd) {
      this.cdForm.patchValue(this.cd);
    } else {
      this.cdForm.reset({
        year: new Date().getFullYear(),
        price: 0
      });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.cdForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.cdForm.get(fieldName);
    if (field && field.errors && (field.dirty || field.touched)) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['minlength']) return `Minimum length is ${field.errors['minlength'].requiredLength}`;
      if (field.errors['maxlength']) return `Maximum length is ${field.errors['maxlength'].requiredLength}`;
      if (field.errors['min']) return `Minimum value is ${field.errors['min'].min}`;
      if (field.errors['max']) return `Maximum value is ${field.errors['max'].max}`;
      if (field.errors['pattern']) return 'Invalid format';
    }
    return '';
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
