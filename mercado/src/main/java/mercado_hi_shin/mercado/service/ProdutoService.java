package mercado_hi_shin.mercado.service;

import mercado_hi_shin.mercado.excecoes.CodigoProdutoExistenteException;
import mercado_hi_shin.mercado.model.Produto;
import mercado_hi_shin.mercado.repository.ProdutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 *
 * @author joaov
 */
@Service
public class ProdutoService {

    @Autowired
    private ProdutoRepository produtoRepository; // Injeta a interface Repository

    public void cadastrarProduto(Produto p) throws IllegalArgumentException, CodigoProdutoExistenteException {
        //1. logica de Negócio (validação)
        if(p.getCodigo() <= 0){
            throw new IllegalArgumentException("Código do produto inválido.");
        }

        if(produtoRepository.existsByCodigo(p.getCodigo())){
            // em um sistema web. isso se traduz em um erro http 409 (conflict)
            throw new IllegalArgumentException("código ja existe: " + p.getCodigo());
        }
        //2. chmada á Persistência

        try{
            produtoRepository.save(p);
        }catch(RuntimeException e){
            throw new RuntimeException("Falha ao salvar o produto no banco de dados.", e);
        }
    }

    public  List<Produto> listar() {
        return produtoRepository.findAll();
    }

    public List<Produto> buscarPorNome(String filtro){
        return produtoRepository.findByNomeContainingIgnoreCase(filtro);
    }

    public Produto buscarPorCodigo(int codigo){
        return produtoRepository.findByCodigo(codigo);
    }
}
