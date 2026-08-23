import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Project } from '../services/project';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User implements OnInit {

  users: any[] = [];

  constructor(
    private project: Project,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.project.getuser().subscribe({
      next: (data: any) => {
        console.log(data);
        this.users = data;
        this.cdr.detectChanges();  
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }
}