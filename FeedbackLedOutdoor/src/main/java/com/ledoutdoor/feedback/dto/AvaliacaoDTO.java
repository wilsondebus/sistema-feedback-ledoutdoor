package com.ledoutdoor.feedback.dto;

import jakarta.validation.constraints.*;


// O DTO será responsável por receber e validar os dados enviados pelo formulário do site
public class AvaliacaoDTO {

    private Integer vendedorId;

    @NotNull(message = "A nota é obrigatória")
    @Min(value = 0, message = "A nota mínima é 0")
    @Max(value = 5, message = "A nota máxima é 5")
    private Integer nota;

    @Size(max = 2000, message = "O comentário deve ter até 2000 caracteres")
    private String comentario;

    public Integer getVendedorId() {
        return vendedorId;
    }

    public void setVendedorId(Integer vendedorId) {
        this.vendedorId = vendedorId;
    }

    public Integer getNota() {
        return nota;
    }

    public void setNota(Integer nota) {
        this.nota = nota;
    }

    public String getComentario() {
        return comentario;
    }

    public void setComentario(String comentario) {
        this.comentario = comentario;
    }
}