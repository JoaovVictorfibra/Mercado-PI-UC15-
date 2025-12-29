package mercado_hi_shin.mercado.repository;

import mercado_hi_shin.mercado.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Integer>{
    //spring implementa automaticamente:
    //List<Produto> findAll();
    //Produto save(produto produto);

    boolean existsByCodigo(int codigo);

    List<Produto> findByNomeContainingIgnoreCase(String nome);

    Produto findByCodigo(int codigo);
}
