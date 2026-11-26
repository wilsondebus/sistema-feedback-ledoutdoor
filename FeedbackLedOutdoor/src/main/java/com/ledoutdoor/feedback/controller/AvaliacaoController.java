package com.ledoutdoor.feedback.controller;

import com.ledoutdoor.feedback.dto.AvaliacaoDTO;
import com.ledoutdoor.feedback.service.AvaliacaoService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/avaliacoes")
public class AvaliacaoController {

    private final AvaliacaoService avaliacaoService;

    public AvaliacaoController(
            AvaliacaoService avaliacaoService) {

        this.avaliacaoService = avaliacaoService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> salvarAvaliacao(
            @Valid @RequestBody AvaliacaoDTO dto) {

        avaliacaoService.salvar(dto);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of(
                        "mensagem",
                        "Avaliação enviada com sucesso!"
                ));
    }
}