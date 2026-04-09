package com.example.backend6.repository;

import com.example.backend6.model.Student;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public class StudentRepository {

    private Map<Long, Student> database = new HashMap<>();
    private Long idCounter = 1L;

    public Student save(Student student){

        if(student.getId() == null){

            student.setId(idCounter++);

        }

        database.put(student.getId(), student);

        return student;
    }

    public List<Student> findAll(){

        return new ArrayList<>(database.values());
    }

    public Optional<Student> findById(Long id){

        return Optional.ofNullable(database.get(id));
    }

    public void delete(Long id){

        database.remove(id);
    }
}