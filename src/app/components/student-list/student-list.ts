import { Component } from '@angular/core';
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
export class StudentList {

  students: Student[] = [];
  searchText = '';

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  searchStudents(): void {
    if (this.searchText.trim() === '') {
      this.loadStudents();
    } else {
      this.students =
        this.studentService.searchStudents(this.searchText);
    }
  }

  editStudent(id: number): void {
    this.router.navigate(['/edit-student', id]);
  }

  deleteStudent(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {
      this.studentService.deleteStudent(id);
      this.searchStudents();
      alert('Student deleted successfully!');
    }
  }
}