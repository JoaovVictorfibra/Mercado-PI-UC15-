package mercado_hi_shin.mercado.controller;

import mercado_hi_shin.mercado.model.ItemVenda;
import mercado_hi_shin.mercado.model.RegistroVenda;
import mercado_hi_shin.mercado.repository.RegistroVendaRepository;
import mercado_hi_shin.mercado.service.RegistroVendaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registros")
public class RegistroVendaController {

    @Autowired
    private RegistroVendaService registroVendaService;

    //classe auxiliar (DTO)
    public static class VendaRequest{
        public RegistroVenda registroVenda;
        public List<ItemVenda> itens;
    }

    //POST /api/registros (registra uma nova venda)
    @PostMapping
    public ResponseEntity<RegistroVenda> registrarVenda(@RequestBody VendaRequest request){
        System.out.println("valor total recebido no Java: " + request.registroVenda.getTotal());
        try{
            RegistroVenda vendaRegistrada = registroVendaService.registrarVenda(
                    request.registroVenda,
                    request.itens
            );
            return new ResponseEntity<>(vendaRegistrada, HttpStatus.CREATED);
        }catch(Exception e){
            e.printStackTrace();
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // GET /api/registro (lista todos os registros)
    @GetMapping
    public List<RegistroVenda> listarRegistros(){
        return registroVendaService.listarTodos();
    }

    //GET /api/registros/buscar?nome=filtro (buscar por nome/filtro)
    @GetMapping("/buscar")
    public List<RegistroVenda> buscarRegistros(@RequestParam(required = false) String nome){
        if(nome == null || nome.isEmpty()){
            return registroVendaService.listarTodos();
        }
        return registroVendaService.buscarPorNome(nome);
    }
}
