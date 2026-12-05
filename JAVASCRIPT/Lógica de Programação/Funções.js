//TODO: FUNCTION
    //? As funções são blocos de código reutilizáveis que realizam uma tarefa específica
    //* Sintaxe:
        function nomeDaFuncao(parametro1, parametro2) {
            // corpo da função
        return resultado;
        }
    //! EXEMPLO:
    function darBoasVindas(nome) {
        console.log("Olá, " + nome);
    }
    darBoasVindas("Carlos");
    //* Decidiu o que iria dentro da função, sendo "nome" apenas simbólico

//! Exemplos de amostra após o código:
    //TODO: Quando não precisar mais usar:
        console.log(classificarNota(8.0));
          
    //TODO:Quando ainda irá usar para alguma coisa:
        let situacaoAluno = classificarNota(6.70);
            console.log(situacaoAluno);

//TODO: PARÂMETRO REST
    //? Agrupa uma quantidade infinita de parâmetros, recebendo infinitos argumentos(dentro de uma array). //? Parâmetros rest permitem que você agrupe uma quantidade indefinida de argumentos em um array.
        //* Sintaxe:
        function nomeDaFunção(...parâmetroSimbólico) {
            //bloco de código
        }

    //! EXEMPLO:
    function calcularTotal(...precos) {
        let soma = 0;
            for(let i = 0; i < precos.length; i++) {
                soma += precos[i]
            }
        return soma;
    }
console.log(calcularTotal(15,25,10));
console.log(calcularTotal(5,10));

//! DEFINIÇÃO: apenas ensina ao JavaScript o que a função faz
function saudar(nome) {
  console.log("Olá, " + nome + "!");
}
//*Até aqui, nada foi impresso no console.

//! CHAMADA: agora sim o código do corpo é executado
saudar("Maria"); // Olá, Maria!
saudar("João");  // Olá, João!

//TODO: PARÂMETROS E ARGUMENTOS
    function somar(a, b) { //? 'a' e 'b' são PARÂMETROS
        return a + b;
    }
    somar(5, 3); //?5 e 3 são ARGUMENTOS

//TODO: RETURN
    //? O return é usado para retornar um valor de uma função. Quando o return é executado, a função é encerrada e o valor especificado é retornado.
    //! EXEMPLO:
        function classificarIdade(idade) {
    if (idade < 12) {
        return "criança";
    }
    if (idade < 18) {
        return "adolescente";
    }
    return "adulto";
        }
console.log(classificarIdade(8));  // criança
console.log(classificarIdade(15)); // adolescente
console.log(classificarIdade(30)); // adulto

//TODO: FUNÇÃO ANÔNIMA
    //? Uma função anônima é uma função sem nome, geralmente atribuída a uma variável ou passada como argumento para outra função.
    //! EXEMPLO:
        const saudacao = function(nome) {
            return "Olá, " + nome + "!";
        }

//TODO: FUNÇÃO ARROW
    //? Uma função arrow é uma forma concisa de escrever funções em JavaScript, utilizando a sintaxe "=>" (seta).
    //! EXEMPLO:
        const somar = (a, b) => a + b;
        console.log(somar(5, 3)); // 8

//TODO: FUNÇÃO RECURSIVA
    //? Uma função recursiva é uma função que chama a si mesma, permitindo resolver problemas de forma iterativa.
    //! EXEMPLO:
        function fatorial(n) {
            if (n === 0) {
                return 1;
            }
            return n * fatorial(n - 1);
        }
        console.log(fatorial(5)); // 120

//TODO: FUNÇÃO DE ORDEM SUPERIOR
    //? Uma função de ordem superior é uma função que recebe outra função como argumento ou retorna uma função como resultado.
    //! EXEMPLO:
        function aplicarOperacao(a, b, operacao) {
            return operacao(a, b);
        }

//! EXEMPLO DE USO:
        function somar(a, b) {
            return a + b;
        }
        function multiplicar(a, b) {
            return a * b;
        }
        console.log(aplicarOperacao(5, 3, somar)); // 8
        console.log(aplicarOperacao(5, 3, multiplicar)); // 15

//TODO: FUNÇÃO IMEDIATAMENTE INVOCADA (IIFE)
    //? Uma função imediatamente invocada (IIFE) é uma função que é definida e executada imediatamente após sua criação.
    //! EXEMPLO:
        (function() {
            console.log("Esta função é executada imediatamente!");
        })();

//! EXEMPLO DE USO:
        const resultado = (function(a, b) {
            return a + b;
        })(5, 3);
        console.log(resultado); // 8

//TODO: FUNÇÃO COM PARÂMETROS PADRÃO
    //? Parâmetros padrão permitem que você defina valores padrão para os parâmetros de uma função, caso nenhum valor seja fornecido durante a chamada da função.
    //! EXEMPLO:
        function saudacao(nome = "Visitante") {
            return "Olá, " + nome + "!";
        } 
        console.log(saudacao()); // Olá, Visitante!
        console.log(saudacao("Alice")); // Olá, Alice!

//TODO: FUNÇÃO COM PARÂMETROS REST
    //? Parâmetros rest permitem que você agrupe uma quantidade indefinida de argumentos em um array.
    //! EXEMPLO:
        function somarTodos(...numeros) {
            return numeros.reduce((acumulador, numero) => acumulador + numero, 0);
        }
        console.log(somarTodos(1, 2, 3, 4)); // 10

//TODO: FUNÇÃO COM RETORNO DE OBJETO
    //? Uma função pode retornar um objeto, permitindo que você encapsule múltiplos valores em uma única estrutura.
    //! EXEMPLO:
        function criarPessoa(nome, idade) {
            return {
                nome: nome,
                idade: idade
            };
        }
        const pessoa = criarPessoa("João", 30);
        console.log(pessoa.nome); // João
        console.log(pessoa.idade); // 30

//TODO: FUNÇÃO COM CALLBACK
    //? Uma função callback é uma função passada como argumento para outra função, que será executada após algum tipo de evento ou operação.
    //! EXEMPLO:
        function processarEntradaUsuario(callback) {
            const nome = prompt("Por favor, insira seu nome.");
            callback(nome);
        }
        processarEntradaUsuario(function(nome) {
            console.log("Olá, " + nome + "!");
        });

//TODO: FUNÇÃO COM PROMISE
    //? Uma Promise é um objeto que representa a eventual conclusão (ou falha) de uma operação assíncrona e seu valor resultante.
    //! EXEMPLO:
        function buscarDados(url) {
            return new Promise((resolve, reject) => {
                fetch(url)
                    .then(response => response.json())
                    .then(data => resolve(data))
                    .catch(error => reject(error));
            }); 
        }  

//! EXEMPLO DE USO:
        buscarDados("https://api.exemplo.com/dados")
            .then(dados => console.log(dados))
            .catch(erro => console.error(erro));

//TODO: FUNÇÃO COM ASYNC/AWAIT
    //? Async/Await é uma sintaxe que permite escrever código assíncrono de forma mais legível, utilizando palavras-chave async e await.
    //! EXEMPLO:   
        async function buscarDadosAsync(url) {
            try {
                const response = await fetch(url);
                const data = await response.json();
                console.log(data);
            } catch (error) {
                console.error(error);
            }
        }

//! EXEMPLO DE USO:
        buscarDadosAsync("https://api.exemplo.com/dados");

//TODO: FUNÇÃO COM CLOSURE
    //? Um closure é uma função que "lembra" do escopo em que foi criada, mesmo após esse escopo ter sido encerrado.
    //! EXEMPLO:
        function criarContador() {
            let contador = 0;
            return function() {
                contador++;
                return contador;
            }
        }
        const contador = criarContador();
        console.log(contador()); // 1
        console.log(contador()); // 2

