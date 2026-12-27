import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
  ActivatedRoute
} from '@angular/router';

import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {

  studentId: number | null = null;

  fullName = '';
  email = '';
  course = '';
  age: number | null = null;

  errorMessage = '';

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      this.studentId = Number(id);

      this.studentService.getStudentById(this.studentId)
        .subscribe({
          next: (student) => {
            this.fullName = student.fullName;
            this.email = student.email;
            this.course = student.course;
            this.age = student.age;
          },
          error: (error) => {
            console.error('Error loading student:', error);
            this.errorMessage = 'Student not found.';
          }
        });
    }
  }

  addStudent(): void {

    this.errorMessage = '';

    // Required fields
    if (
      !this.fullName.trim() ||
      !this.email.trim() ||
      !this.course.trim() ||
      this.age === null
    ) {
      this.errorMessage = 'All fields are required!';
      return;
    }

    // Name validation
    if (this.fullName.trim().length < 2) {
      this.errorMessage =
        'Name must contain at least 2 characters.';
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email.trim())) {
      this.errorMessage = 'Enter a valid email address.';
      return;
    }

    // Age validation
    if (
      !Number.isInteger(this.age) ||
      this.age < 16 ||
      this.age > 100
    ) {
      this.errorMessage =
        'Age must be a whole number between 16 and 100.';
      return;
    }

    const studentData = {
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      course: this.course.trim(),
      age: this.age
    };

    // Update existing student
    if (this.studentId !== null) {

      this.studentService.updateStudent({
        id: this.studentId,
        ...studentData
      }).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.router.navigate(['/students']);
        },
        error: (error) => {
          console.error('Update error:', error);
          this.errorMessage =
            'Failed to update student. Please check the details.';
        }
      });

    } else {

      // Add new student
      this.studentService.addStudent(studentData)
        .subscribe({
          next: () => {
            alert('Student added successfully!');
            this.router.navigate(['/students']);
          },
          error: (error) => {
            console.error('Add error:', error);

            this.errorMessage =
              error.status === 400 || error.status === 409
                ? 'Invalid details or email already registered.'
                : 'Failed to add student. Please try again.';
          }
        });
    }
  }
}