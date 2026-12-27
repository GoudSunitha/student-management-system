package com.training.studentmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.training.studentmanagement.entity.Student;
import com.training.studentmanagement.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    // Add Student
    public Student addStudent(Student student) {

        if (repository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new IllegalArgumentException(
                "Email already registered!"
            );
        }

        return repository.save(student);
    }

    // View All Students
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // Search Student by ID
    public Student getStudentById(Long id) {
        return repository.findById(id)
            .orElseThrow(() ->
                new IllegalArgumentException(
                    "Student not found with ID: " + id
                )
            );
    }

    // Update Student
    @Transactional
    public Student updateStudent(Long id, Student updatedStudent) {

        Student existing = getStudentById(id);

        existing.setFullName(updatedStudent.getFullName());
        existing.setEmail(updatedStudent.getEmail());
        existing.setCourse(updatedStudent.getCourse());
        existing.setAge(updatedStudent.getAge());

        return repository.save(existing);
    }

    // Delete Student
    public void deleteStudent(Long id) {

        if (!repository.existsById(id)) {
            throw new IllegalArgumentException(
                "Student not found with ID: " + id
            );
        }

        repository.deleteById(id);
    }
}