package mercado_hi_shin.mercado.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

/**
 *
 * @author joaov
 */
@Entity
@Table(name = "registrovenda")
public class RegistroVenda {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(name = "total")
    private Double total;
    private String nome;
    @Column(name = "forma_pagamento")
    private String formaPagamento;

    @Column(name = "hora")
    private LocalDateTime hora;
    public RegistroVenda() {
    }

    @PrePersist
    protected void onCreate(){
        this.hora = LocalDateTime.now();
    }
    public RegistroVenda(int id, Double total, String nome, String formaPagamento) {
        this.id = id;
        this.total = total;
        this.nome = nome;
        this.formaPagamento = formaPagamento;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getFormaPagamento() {
        return formaPagamento;
    }

    public void setFormaPagamento(String formaPagamento) {
        this.formaPagamento = formaPagamento;
    }

    public LocalDateTime getHora() {
        return hora;
    }

    public void setHora(LocalDateTime hora) {
        this.hora = hora;
    }

}
