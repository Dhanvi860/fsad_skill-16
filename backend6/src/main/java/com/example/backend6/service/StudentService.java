package com.example.backend6.service;

import com.example.backend6.model.Student;
import com.example.backend6.repository.StudentRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {

        this.repository = repository;

    }

    public ResponseEntity<Student> addStudent(Student student){

        return ResponseEntity.ok(repository.save(student));

    }

    public ResponseEntity<List<Student>> getStudents(){

        return ResponseEntity.ok(repository.findAll());

    }

    public ResponseEntity<Student> updateStudent(Long id, Student student){

        Student existing = repository.findById(id)

                .orElseThrow(() -> new RuntimeException("Student not found"));

        existing.setName(student.getName());
        existing.setEmail(student.getEmail());
        existing.setCourse(student.getCourse());

        return ResponseEntity.ok(repository.save(existing));
    }

    public ResponseEntity<String> deleteStudent(Long id){

        repository.delete(id);

        return ResponseEntity.ok("Deleted Successfully");
    }
}