package com.ledoutdoor.feedback.controller;

import com.ledoutdoor.feedback.model.Vendedor;
import com.ledoutdoor.feedback.repository.VendedorRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;


//Essa classe permitirá que o front-end consulte os vendedores cadastrados no banco de dados.
@RestController
@RequestMapping("/api/vendedores")
public class VendedorController {

    private final VendedorRepository vendedorRepository;

    public VendedorController(
            VendedorRepository vendedorRepository) {

        this.vendedorRepository = vendedorRepository;
    }

    @GetMapping
    public List<Vendedor> listarVendedores() {

        return vendedorRepository.findByAtivoTrue();
    }
}