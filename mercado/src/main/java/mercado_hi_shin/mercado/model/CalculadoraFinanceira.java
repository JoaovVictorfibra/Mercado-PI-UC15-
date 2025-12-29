package mercado_hi_shin.mercado.model;

import java.util.List;

/**
 *
 * @author joaov
 */
public class CalculadoraFinanceira {

    public static double calcularSubTotal(List<ItemVenda> itens){
        if(itens == null || itens.isEmpty()){
            return 0.0;
        }

        double subTotal =  0.0;
        for(ItemVenda item : itens){
            subTotal += item.getPrecoUnitario() * item.getQuantidade();
        }
        return subTotal;
    }

    public static double aplicarDesconto(double valor, double percentualDesconto){
        if(percentualDesconto < 0 || percentualDesconto > 100){
            throw new IllegalArgumentException("Percentual de desconto inválido.");
        }
        return valor * (1 - (percentualDesconto / 100.0));
    }
}
