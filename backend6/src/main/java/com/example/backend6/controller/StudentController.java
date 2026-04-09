package com.example.backend6.controller;

import com.example.backend6.model.Student;
import com.example.backend6.service.StudentService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin("*")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {

        this.service = service;

    }

    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student){

        return service.addStudent(student);

    }

    @GetMapping
    public ResponseEntity<List<Student>> getStudents(){

        return service.getStudents();

    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id,

                                                 @RequestBody Student student){

        return service.updateStudent(id, student);

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id){

        return service.deleteStudent(id);

    }
}