package com.ledoutdoor.feedback.service;

import com.ledoutdoor.feedback.dto.AvaliacaoDTO;
import com.ledoutdoor.feedback.model.Avaliacao;
import com.ledoutdoor.feedback.model.Vendedor;
import com.ledoutdoor.feedback.repository.AvaliacaoRepository;
import com.ledoutdoor.feedback.repository.VendedorRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;


//Essa classe será responsável pelas regras de negócio do sistema.
@Service
public class AvaliacaoService {

    private final AvaliacaoRepository avaliacaoRepository;
    private final VendedorRepository vendedorRepository;

    public AvaliacaoService(
            AvaliacaoRepository avaliacaoRepository,
            VendedorRepository vendedorRepository) {

        this.avaliacaoRepository = avaliacaoRepository;
        this.vendedorRepository = vendedorRepository;
    }

    public Avaliacao salvar(AvaliacaoDTO dto) {

        Avaliacao avaliacao = new Avaliacao();

        if (dto.getVendedorId() != null) {

            Vendedor vendedor = vendedorRepository
                    .findById(dto.getVendedorId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Vendedor não encontrado"
                    ));

            if (!vendedor.isAtivo()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Vendedor inativo"
                );
            }

            avaliacao.setVendedor(vendedor);
        }

        avaliacao.setNota(dto.getNota());
        avaliacao.setComentario(dto.getComentario());

        return avaliacaoRepository.save(avaliacao);
    }
}