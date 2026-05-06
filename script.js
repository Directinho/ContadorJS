//Criamos uma variável para armazenar o valor do contador

let contador = 0

//Selecionamos os elementos do HTML que queremos manipular e usamos o ID que definimos no HTML
const display = document.getElementById("display");
const botao = document.getElementById("btnIncrementar");

//Criamos uma função que será executada no clique
function incrementar(){
    //Aumenta o valor da variavel contador em 1
    contador = contador + 1;
    //Atualiza o texto que aparece na tela (O parágrafo #display)
    display.innerText = contador;
    //exibe no console do navegador para fins de depuração
    console.log("O valor atual é: " + contador);
}
//Adicionamos um "Escutador de eventos" ao botão
//ele fica "ouvindo" quando o usuário clica e chama a função incrementar
botao.addEventListener("click", incrementar);