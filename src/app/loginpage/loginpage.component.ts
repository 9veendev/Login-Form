import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loginpage',
  templateUrl: './loginpage.component.html',
  styleUrls: ['./loginpage.component.css']
})
export class LoginpageComponent {

  constructor(private  router:Router){}

  loginData = {
    email: '',
    password: '',
  };

  onSubmit() {
    if (this.loginData.email && this.loginData.password) {
      console.log('User Login Data:', this.loginData);
      // ✅ You can later call your API here
      this.router.navigate(['/dashboard'], {
        state: { username: this.loginData.email },
      });
    }
  }

}
