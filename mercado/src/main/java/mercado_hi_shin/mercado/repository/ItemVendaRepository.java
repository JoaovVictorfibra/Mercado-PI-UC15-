package mercado_hi_shin.mercado.repository;

import mercado_hi_shin.mercado.model.ItemVenda;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemVendaRepository extends JpaRepository<ItemVenda, Long> {
    List<ItemVenda> findByRegistroVendaId(int registroVendaId);
}
