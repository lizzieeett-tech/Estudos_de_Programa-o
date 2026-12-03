//! -------------------------------------------------- COMANDOS JAVASCRIPT --------------------------------------------------

//TODO: Comandos MATH

    //Math.ceil(X) = Transforma o número decimal(X) em inteiro [Aumentando].
    //! EXEMPLO:
        Math.ceil(34.5); // = 35
        Math.ceil(-34.5); // = -34, pois -34 é maior que -34.5

    //Math.floor(X) = Transforma o número decimal(X) em inteiro [Diminuindo].
    //! EXEMPLO: 
        Math.floor(2.6); // = 2
        Math.floor(-2.6); // = -3, pois -3 é menor que -2.6

    //Math.trunc(X) = Serve para eliminar completamente a parte decimal.
    //! EXEMPLO: 
        Math.trunc(4.9); // = 4
        Math.trunc(-2.83916912); // = -2

    //Math.random(X) = Gera um número aleatório entre 0 e 1.
    //! EXEMPLO:
        console.log(Math.random());
    //Para fazer com que ele gere números maiores, deve-se multiplicá-lo.
        console.log(Math.random()*101);

    //Math.PI = Serve para informar o número exato de PI.
    //! EXEMPLO:
        let raioDaPizza = 20;
        let tamanhoDaBorda = 2 * Math.PI * raioDaPizza;
            console.log("O tamanho da borda é: " + tamanhoDaBorda.toFixed(2) + " cm");

    //Math.sqrt(X) = Serve para calcular a raíz quadrada de X.
    //! EXEMPLO:
        Math.sqrt(9); // = 3, pois 3x3=9

    //Math.round(X) = Serve para arrendodar para o número inteiro mais próximo. Tendo como meio {0.5}
    //! EXEMPLO:
        Math.round(40.2); //=40
        Math.round(40.5); //=41, pois como está exatamente no meio, sempre vai ser arredondar pra cima
        Math.round(40.8); //=41

    //Math.abs(X) = Transforma números negativos em positivos.
    //! EXEMPLO:
        Math.abs(-20); // = 20
        Math.abs(20); // = 20, pois se for positivo não faz nenhuma diferença.

    //Math.max(X,X,X,X) = Seleciona o maior número .
    //! EXEMPLO:
     Math.max(4,7,9,29); // = 29

    //Math.min(X,X,X,X) = Seleciona o menor número.
    //! EXEMPLO:
        Math.min(1,8,6,34); // = 1

//! -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: REPLACE, REPLACEALL
    //? Serve para procurar uma palavra ou letra dentro de uma string e substituí-la por outra, devolvendo sem alterar a original.

    //! REPLACE
    //? Altera apenas a primeira ocorrência da palavra ou letra, caso queira alterar todas as ocorrências, deve-se utilizar o REPLACEALL.
        //* Sintaxe:
            variávelOriginal.replace('original' , 'substituição');

    //! EXEMPLO:
        let numero = '7,5';
        let correção = numero.replace(',' , '.');
            console.log(corrigido); // 7.5

    //! REPLACEALL
    //? Serve para substituir todas as ocorrências de uma palavra ou letra dentro de uma string.

    //! EXEMPLO:
        let resultado = 'lalala'.replaceAll('a','o');
            console.log(resultado); // = lololo

    // ---> Diferença entre REPLACE e REPLACEALL:
    const frase = "O gato é um animal doméstico. O gato é muito fofo.";

    const novaFraseReplace = frase.replace("gato", "cachorro");
    const novaFraseReplaceAll = frase.replaceAll("gato", "cachorro");

    console.log(novaFraseReplaceAll); 
        // Saída: "O cachorro é um animal doméstico. O cachorro é muito fofo."
    console.log(novaFraseReplace); 
        // Saída: "O cachorro é um animal doméstico. O gato é muito fofo."

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: ToLowerCase, ToUpperCase, 
    //? Serve para transformar todas as letras de uma string em minúsculas ou maiúsculas, respectivamente.

    //! toLowerCase()
        //* Essa função serve para transformar todas as letras de um texto em minúsculas
    //!EXEMPLO:
        let resposta = prompt("Digite SIM ou NÂO:").toLowerCase(); 
        // ---> Se for SIM, Sim ou sim o sistema irá entender que é a mesma coisa

    //! toUpperCase()
        //* Essa função serve para transformar todas as letras de um texto em maiúsculas
    //! EXEMPLO:
        let nome = prompt("Qual seu nome?").toUpperCase();
        // Independente da resposta, o resultado será tudo maiúsculo

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

function repeat() {
          //Serve para repetir uma variável
     //EXEMPLO:
          let rir = "kkk";
               alert(rir.repeat(3));
}
repeat();

