import { Component } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';

// import { AuthService } from './auth.service';



@Component({
  selector: 'app-login',

  templateUrl: './login.component.html',

  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;

  username: string = '';

  password: string = '';

  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],

      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.loginForm.valid) {
      const userData = this.loginForm.value;

      console.log('User logged in successfully:', userData);

      alert('Log in successful');

      // this.router.navigate(['/login']);
    }
  }
}  

 