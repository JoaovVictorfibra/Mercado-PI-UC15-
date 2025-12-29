package mercado_hi_shin.mercado.service;

import mercado_hi_shin.mercado.model.Funcionario;
import mercado_hi_shin.mercado.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 *
 * @author joaov
 */
@Service
public class FuncionarioService {

    @Autowired
    private FuncionarioRepository funcionarioRepository;

    public Funcionario autenticar(String login, String senha) throws SecurityException {
        Funcionario funcionarioAutenticado = funcionarioRepository.findByLoginAndSenha(login, senha);

        if(funcionarioAutenticado == null){
            throw new SecurityException("Login ou senha inválidos.");
        }
        return funcionarioAutenticado;
    }

    public void registrarNovoFuncionario(Funcionario f) throws IllegalArgumentException{
        // Validação de negócop: checar se login já existe
        if(funcionarioRepository.existsByLogin(f.getLogin())){
            throw new IllegalArgumentException("Login já cadastrado no sistema.");
        }
        //Persistência
        funcionarioRepository.save(f);
    }

    public List<Funcionario> listarTodos(){
        return funcionarioRepository.findAll();
    }
}
