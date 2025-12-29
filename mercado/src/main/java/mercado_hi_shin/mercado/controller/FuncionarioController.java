package mercado_hi_shin.mercado.controller;

import mercado_hi_shin.mercado.model.Funcionario;
import mercado_hi_shin.mercado.service.FuncionarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/funcionarios")
public class FuncionarioController {

    @Autowired
    private FuncionarioService funcionarioService;

    //Classe auxiliar para receber Login e Senha (Data Transfer Object)
    public static class AuthRequest {
        public String login;
        public String senha;

        // Getters e Setters CORRIGIDOS:
        public String getLogin() { return login; }

        // O setter deve aceitar o valor do JSON como argumento
        public void setLogin(String login) {
            this.login = login;
        }

        public String getSenha() { return senha; }

        // O setter deve aceitar o valor do JSON como argumento
        public void setSenha(String senha) {
            this.senha = senha;
        }
    }

    // 1. Endpoint de Login (POST /api/funcionarios/login)
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        try {
            Funcionario f = funcionarioService.autenticar(authRequest.login, authRequest.senha);

            //Retorna um mapa contendo apenas dados seguros (sem a senha)
            Map<String, Object> response = new HashMap<>();
            response.put("login", f.getLogin());
            response.put("nivel", f.getNivel());

            //Status 200 Ok
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (SecurityException e) {
            //Status 401 Unauthorized para login/senha inválidos
            Map<String, String> erro = new HashMap<>();
            erro.put("mensagem", e.getMessage());
            return new ResponseEntity<>(e.getMessage(), HttpStatus.UNAUTHORIZED);
        } catch (Exception e) {
            Map<String, String> erro = new HashMap<>();
            erro.put("mensagem", "Erro interno ao tentar autenticar.");
            return new ResponseEntity<>("Erro interno ao tentar autenticar.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    //2. Endpoint de cadastro (POST /api/funcionarios/cadastro)
    @PostMapping("/cadastro")
    public ResponseEntity<String> cadastrarFuncionario(@RequestBody Funcionario funcionario){
        try{
            funcionarioService.registrarNovoFuncionario(funcionario);
            //Status 201 Created
            return new ResponseEntity<>("Funcionário cadastrado com sucesso!", HttpStatus.CREATED);
        }catch (Exception e){
            return new ResponseEntity<>("Erro interno ao cadastrar funcionario.", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
