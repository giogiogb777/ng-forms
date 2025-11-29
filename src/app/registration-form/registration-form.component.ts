import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.scss']
})
export class RegistrationFormComponent {
  @ViewChild('registrationForm') registrationForm!: NgForm;

  formModel = {
    search: ''
  }

  // Form model object - simplified
  userModel = {
    fullName: '',
    password: '',
    confirmPassword: ''
  };
  
  submitted = false;

  onSubmit(registrationForm: any) {
    this.submitted = true;
    console.log('Form Submitted!', this.userModel);
    console.log('Form Valid:', registrationForm.valid);
  }

  resetForm(registrationForm: any) {
    registrationForm.reset();
    this.submitted = false;
  }

  submit(f: NgForm) {
    console.log(f, '__HERE__')
  }
}
