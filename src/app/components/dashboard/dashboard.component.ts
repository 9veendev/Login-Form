import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  username: string='';

  constructor(private router:Router){
    // Get username from router state
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as { username: string };
    this.username = state?.username?.split('@')[0] || 'User';
  }

  logout(){
    this.router.navigate(['./login']);
  }
}
