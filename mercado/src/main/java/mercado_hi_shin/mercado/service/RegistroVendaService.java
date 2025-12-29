package mercado_hi_shin.mercado.service;

import mercado_hi_shin.mercado.model.CalculadoraFinanceira;
import mercado_hi_shin.mercado.model.ItemVenda;
import mercado_hi_shin.mercado.model.RegistroVenda;
import mercado_hi_shin.mercado.repository.RegistroVendaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RegistroVendaService {

    @Autowired
    private RegistroVendaRepository registroVendaRepository;

    public RegistroVenda registrarVenda(RegistroVenda venda, List<ItemVenda> itens){
        if(venda.getNome() == null || venda.getNome().trim().isEmpty()){
            venda.setNome("Consumidor Final");
        }
        venda.setHora(LocalDateTime.now());

        return registroVendaRepository.save(venda);
    }

    public List<RegistroVenda> listarTodos(){
        return registroVendaRepository.findAll();
    }

    public List<RegistroVenda> buscarPorNome(String filtro){
        return registroVendaRepository.findByNomeContainingIgnoreCase(filtro);
    }
}
