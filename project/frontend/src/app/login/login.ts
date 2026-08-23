import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Project } from '../services/project';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  userName = '';

  constructor(
    private project: Project,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  login() {
    this.project.getLogin(this.userName).subscribe({
      next: (data: any) => {
        console.log(data);

        if (data.success) {
          localStorage.setItem('isLoggedIn', 'true');

          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
          this.router.navigateByUrl(returnUrl);
        } else {
          console.log('Invalid username');
        }
      },
      error: (err: any) => {
        console.log('error', err);
      }
    });
  }

  closePopup() {
    console.log('Close popup');
    this.router.navigateByUrl('/');   
  }
}