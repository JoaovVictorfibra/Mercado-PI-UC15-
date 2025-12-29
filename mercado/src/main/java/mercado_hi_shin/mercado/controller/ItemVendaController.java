package mercado_hi_shin.mercado.controller;

import mercado_hi_shin.mercado.model.ItemVenda;
import mercado_hi_shin.mercado.repository.ItemVendaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/itens-venda")
public class ItemVendaController {

    @Autowired
    private ItemVendaRepository itemVendaRepository;

    // Endpoint: GET /api/itens-venda/venda/5 (busca itens da venda 5)
    @GetMapping("/venda/{id}")
    public List<ItemVenda> listarPorVenda(@PathVariable int id) {
        return itemVendaRepository.findByRegistroVendaId(id);
    }
}