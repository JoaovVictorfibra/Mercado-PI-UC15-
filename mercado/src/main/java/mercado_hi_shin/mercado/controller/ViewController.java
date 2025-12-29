package mercado_hi_shin.mercado.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    // Faz com que a URL "/" aponte para o index.html
    @GetMapping("/")
    public String index() {
        return "forward:/index.html";
    }

    // Faz com que a URL "/login" também aponte para o index.html
    @GetMapping("/login")
    public String login() {
        return "forward:/index.html";
    }
}