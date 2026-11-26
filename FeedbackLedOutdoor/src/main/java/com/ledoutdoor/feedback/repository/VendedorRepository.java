package com.ledoutdoor.feedback.repository;

import com.ledoutdoor.feedback.model.Vendedor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VendedorRepository
        extends JpaRepository<Vendedor, Integer> {

    List<Vendedor> findByAtivoTrue();

}