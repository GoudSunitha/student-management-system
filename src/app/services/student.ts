import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];
  private nextId = 1;

  getStudents(): Student[] {
    return [...this.students];
  }

  addStudent(student: Omit<Student, 'id'>): void {
    this.students.push({
      ...student,
      id: this.nextId++
    });
  }

  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = { ...student };
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      s => s.id !== id
    );
  }

  searchStudents(keyword: string): Student[] {
    const search = keyword.toLowerCase().trim();

    return this.students.filter(s =>
      s.fullName.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }
}