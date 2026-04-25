import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideBuilding2,
  LucideLockKeyhole,
  LucideMail,
  LucideShieldCheck,
} from '@lucide/angular';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LucideArrowRight,
    LucideBuilding2,
    LucideLockKeyhole,
    LucideMail,
    LucideShieldCheck,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);

  readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    remember: [false],
  });

  submitted = false;

  get emailInvalid(): boolean {
    const emailControl = this.loginForm.controls.email;
    return emailControl.invalid && (emailControl.touched || this.submitted);
  }

  get passwordInvalid(): boolean {
    const passwordControl = this.loginForm.controls.password;
    return (
      passwordControl.invalid &&
      (passwordControl.touched || this.submitted)
    );
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
  }

}
