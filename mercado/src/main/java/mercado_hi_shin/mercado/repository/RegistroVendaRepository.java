package mercado_hi_shin.mercado.repository;

import mercado_hi_shin.mercado.model.RegistroVenda;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface RegistroVendaRepository extends JpaRepository<RegistroVenda, Integer> {

    List<RegistroVenda> findByNomeContainingIgnoreCase(String nome);
}
