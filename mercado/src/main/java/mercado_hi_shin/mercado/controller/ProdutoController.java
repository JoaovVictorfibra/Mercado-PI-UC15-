package mercado_hi_shin.mercado.controller;

import mercado_hi_shin.mercado.model.Produto;
import mercado_hi_shin.mercado.service.ProdutoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
// import java.util.stream.Collectors; <-- Removido
// import org.springframework.http.HttpStatusCode; <-- Removido

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {

    @Autowired
    private ProdutoService produtoService;

    // POST: Cadastra um novo produto
    @PostMapping
    public ResponseEntity<String> cadastrarProduto(@RequestBody Produto produto){
        try{
            produtoService.cadastrarProduto(produto);
            return new ResponseEntity<>("Produto cadastrado com sucesso!", HttpStatus.CREATED);
        }catch(IllegalArgumentException e){
            // Retorna status 400 Bad Request se a validação falhar (código inválido/duplicado)
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }catch(Exception e){
            return new ResponseEntity<>("Erro interno do servidor: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // GET: Lista todos os produtos
    @GetMapping
    public List<Produto> listarProdutos(){
        return produtoService.listar();
    }

    // GET /api/produtos/codigo/{codigo} (Busca por código)
    @GetMapping("/codigo/{codigo}")
    public ResponseEntity<Produto> buscarPorCodigo(@PathVariable int codigo) {
        Produto produto = produtoService.buscarPorCodigo(codigo);
        if (produto != null) {
            return new ResponseEntity<>(produto, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND); // Status 404
    }

    // GET /api/produtos/buscar?nome=filtro (Busca por nome/filtro)
    @GetMapping("/buscar")
    public List<Produto> buscarPorNome(@RequestParam(required = false) String nome) {
        if (nome == null || nome.isEmpty()) {
            return produtoService.listar(); // Retorna todos se o filtro estiver vazio
        }
        return produtoService.buscarPorNome(nome);
    }
}