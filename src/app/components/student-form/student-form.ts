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

      const student = this.studentService
        .getStudents()
        .find(s => s.id === this.studentId);

      if (student) {
        this.fullName = student.fullName;
        this.email = student.email;
        this.course = student.course;
        this.age = student.age;
      } else {
        this.errorMessage = 'Student not found.';
      }
    }
  }

  addStudent(): void {

    this.errorMessage = '';

    // Check required fields
    if (
      !this.fullName.trim() ||
      !this.email.trim() ||
      !this.course.trim() ||
      this.age === null
    ) {
      this.errorMessage = 'All fields are required!';
      return;
    }

    // Validate name
    if (this.fullName.trim().length < 2) {
      this.errorMessage =
        'Name must contain at least 2 characters.';
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email.trim())) {
      this.errorMessage = 'Enter a valid email address.';
      return;
    }

    // Validate age
    if (
      !Number.isInteger(this.age) ||
      this.age < 16 ||
      this.age > 100
    ) {
      this.errorMessage =
        'Age must be a whole number between 16 and 100.';
      return;
    }

    // Check duplicate email
    const emailExists = this.studentService
      .getStudents()
      .some(student =>
        student.email.toLowerCase() ===
          this.email.trim().toLowerCase() &&
        student.id !== this.studentId
      );

    if (emailExists) {
      this.errorMessage =
        'This email is already registered.';
      return;
    }

    // Edit existing student
    if (this.studentId !== null) {

      const studentExists = this.studentService
        .getStudents()
        .some(s => s.id === this.studentId);

      if (!studentExists) {
        this.errorMessage = 'Student not found.';
        return;
      }

      this.studentService.updateStudent({
        id: this.studentId,
        fullName: this.fullName.trim(),
        email: this.email.trim(),
        course: this.course.trim(),
        age: this.age
      });

      alert('Student updated successfully!');

    } else {

      // Add new student
      this.studentService.addStudent({
        fullName: this.fullName.trim(),
        email: this.email.trim(),
        course: this.course.trim(),
        age: this.age
      });

      alert('Student added successfully!');
    }

    // Return to student list
    this.router.navigate(['/students']);
  }
}