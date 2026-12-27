import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  allStudents: Student[] = [];
  searchText = '';

  constructor(
    private studentService: StudentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Load all students from Spring Boot
  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data) => {

        this.allStudents = data;

        this.searchStudents();

        console.log('Students loaded:', data);
        console.log('Total Students:', this.students.length);

        // Update Angular UI
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading students:', error);
        alert('Failed to load students!');
      }
    });
  }

  // Search students by name, email or course
  searchStudents(): void {

    const search = this.searchText.toLowerCase().trim();

    this.students = this.allStudents.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  // Navigate to Edit Student page
  editStudent(id: number): void {
    this.router.navigate(['/edit-student', id]);
  }

  // Delete student
  deleteStudent(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {

      this.studentService.deleteStudent(id).subscribe({
        next: () => {

          alert('Student deleted successfully!');

          this.loadStudents();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          alert('Failed to delete student!');
        }
      });
    }
  }
}