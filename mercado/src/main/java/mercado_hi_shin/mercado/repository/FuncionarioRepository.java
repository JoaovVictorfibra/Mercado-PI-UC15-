package mercado_hi_shin.mercado.repository;

import mercado_hi_shin.mercado.model.Funcionario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FuncionarioRepository extends JpaRepository<Funcionario, Integer> {

    //Método para autenticar (login/senha)
    Funcionario findByLoginAndSenha(String login, String senha);

    //Método para checar a duplicidade de login no cadastro
    boolean existsByLogin(String login);
}
