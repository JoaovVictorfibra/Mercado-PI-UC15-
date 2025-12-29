package mercado_hi_shin.mercado.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

/**
 *
 * @author joaov
 */
@Entity
@Table(name = "itemvenda")
public class ItemVenda {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private int quantidade;
    private double precoUnitario;
    private double subtotal;

    @ManyToOne
    @JoinColumn(name = "registro_venda_id")
    @JsonIgnore
    private RegistroVenda registroVenda;

    public ItemVenda(){}

    public ItemVenda(String nome, int quantidade, double precoUnitario, double subtotal) {
        this.nome = nome;
        this.quantidade = quantidade;
        this.precoUnitario = precoUnitario;
        this.subtotal = subtotal;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getPrecoUnitario() {
        return precoUnitario;
    }

    public int getQuantidade() {
        return quantidade;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public void setQuantidade(int quantidade) {
        this.quantidade = quantidade;
    }

    public void setPrecoUnitario(double precoUnitario) {
        this.precoUnitario = precoUnitario;
    }

    public double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(double subtotal) {
        this.subtotal = subtotal;
    }

    public RegistroVenda getRegistroVenda() {
        return registroVenda;
    }

    public void setRegistroVenda(RegistroVenda registroVenda) {
        this.registroVenda = registroVenda;
    }
}