//! ----------------------------------------------------------- ESTRUTURAS CONDICIONAIS -----------------------------------------------------------

//? Estruturas condicionais são blocos de código que permitem que o programa tome decisões com base em condições específicas. 
//? Elas são fundamentais para controlar o fluxo de execução do código, permitindo que diferentes ações sejam realizadas dependendo das circunstâncias.

//TODO: IF, ELSE IF, ELSE

    //TODO: IF --> (SE)
    //? O if é uma estrutura condicional que serve para testar se uma expressão lógica é verdadeira ou falsa.
    //* Sintaxe:
        if (condição) {
            // Bloco de código a ser executado se a condição for verdadeira
        }
    //Independente da quantidade de ifs, sempre que uma condição for verdadeira, o restante das condições não será testado.
    //! EXEMPLO:
        let idade = 18;
        if (idade >= 18) {
            alert("Você é maior de idade.");
        }

    //TODO: ELSE IF --> (SE NÃO SE)
    //? O else if é uma estrutura condicional que serve para testar múltiplas condições, caso a primeira condição do if seja falsa.
    //* Sintaxe:
        if (condição1) {
            // Bloco de código a ser executado se a condição1 for verdadeira
        } else if (condição2) {
            // Bloco de código a ser executado se a condição2 for verdadeira
        }
    //! EXEMPLO:
        let nota = 85;
        if (nota >= 90) {
            alert("Excelente!");
        } else if (nota >= 70) {
            alert("Bom trabalho!");
        }

    //TODO: ELSE --> (SE NÃO)
    //? O else é uma estrutura condicional que serve para capturar qualquer caso que não tenha sido tratado pelos ifs anteriores.
    //* Sintaxe:    
        if (condição) {
            // Bloco de código a ser executado se a condição for verdadeira
        } else {
            // Bloco de código a ser executado se a condição for falsa
        }  

    //! EXEMPLO:
        let temperatura = 30;
        if (temperatura > 35) {
            alert("Está muito quente!");
        } else {
            alert("A temperatura está agradável.");
        }

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: SWITCHCASE
    //? Pode ser entendido como um menu de opções
        //? Você deve utilizar essa função quando tiver uma única variável e quer testar se ela é exatamente igual a valores fixos específicos
    //! Não deve ser usado para fins de comparação (>, <), o switch testa apenas igualdades exatas.
    //* Sintaxe:
        let variável = "número1";
            switch (codigocategoria) {
        case 1:
            console.log("Resposta");
        break;
        case 2: 
            console.log("Resposta");
        break;
        default:
            console.log("Resposta caso as duas forem falsas");
        }

//! ----------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: OPERADOR TERNÁRIO
    //? É uma forma curta e em uma única linha de escrever uma estrutura condicional simples
    //? Só aceita 2 condições
    //Sintaxe:
        let variávelCondicional = "valor"
        let variávelDefinitiva  = variávelCondicional >= valorDefinido ? "Mostre isso de verdadeiro" : "Mostre isso de falso";

    //! EXEMPLO:
        let BolasDeGude = 20;
        let status = BolasDeGude >= 18 ? "Bolas de Gude suficiente" : "Bolas de Gude insuficiente";
               
    //Ele é o único operador na programação que precisa de três partes para funcionar
