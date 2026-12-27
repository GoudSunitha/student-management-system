import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalStudents = 0;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe({
      next: (students) => {
        this.totalStudents = students.length;

        console.log('Total Students:', this.totalStudents);

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Dashboard Error:', error);
      }
    });
  }
}