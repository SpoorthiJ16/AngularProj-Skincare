import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  RegiForm: FormGroup;

  username: string = '';

  email: string = '';

  password: string = '';

  repeatpassword: string = '';

  constructor(private formBuilder: FormBuilder) {
    this.RegiForm = this.formBuilder.group({
      username: ['', [Validators.required]],

      email: ['', [Validators.required, Validators.email]],

      password: ['', [Validators.required, Validators.minLength(6)]],

      confirmpassword: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.RegiForm.valid) {
      const userData = this.RegiForm.value;

      console.log('User registered in successfully:', userData);

      alert('Registration successful');

      
    }
  }
}

 