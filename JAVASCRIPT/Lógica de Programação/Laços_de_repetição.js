//! -------------------------------------------------------------------------ESTRUTURAS DE REPETIÇÃO-----------------------------------------------------------------------------------------

//TODO: FOR
    //? O for é uma estrutura de repetição que permite executar um bloco de código várias vezes, com base em uma condição específica.
    //* Sintaxe:
        for (inicialização; condição; incremento) {
            // Bloco de código a ser executado enquanto a condição for verdadeira
        }
    //! EXEMPLO:
        for (let i = 0; i < 5; i++) {
            console.log("Número: " + i);
        }

    //! Modo de leitura:
        //? Inicialização: let i = 0 (define a variável de controle i e a inicializa com 0)
        //? Condição: i < 5 (verifica se i é menor que 5; enquanto for verdadeiro, o loop continua)
        //? Incremento: i++ (incrementa i em 1 a cada iteração do loop)

//* VARIAÇÕES DO FOR:
    //? REGRESSIVO:
        for (let i = 5; i > 0; i--) {
            console.log("Número: " + i);
        }
    
    //? PULANDO NÚMEROS:
        for (let i = 0; i < 10; i += 2) {
            console.log("Número: " + i);
        }
    // Saída: 0, 2, 4, 6, 8

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: WHILE
    //? O while é uma estrutura de repetição que executa um bloco de código enquanto uma condição for verdadeira.
    //* Sintaxe:
        while (condição) { //verifica a condição antes de executar o bloco de código
            // Bloco de código a ser executado enquanto a condição for verdadeira
        }
    //! EXEMPLO:
        let contador = 0;
        while (contador < 5) {
            console.log("Número: " + contador);
            contador++;
        }
    // Saída: 0, 1, 2, 3, 4

    //! Modo de leitura:
        //? Condição: contador < 5 (verifica se contador é menor que 5; enquanto for verdadeiro, o loop continua)
        //? Incremento: contador++ (incrementa contador em 1 a cada iteração do loop)

//! Laço infinito:
    //? Um laço infinito ocorre quando a condição de parada nunca é satisfeita, resultando em uma execução contínua do bloco de código.
    //* Exemplo de laço infinito:
        let i = 1;
        while (i <= 10) {
            console.log(i);
        // i++ foi esquecido!
        // i sempre vale 1
        // trava o programa!
        }

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: DIFERENÇA ENTRE FOR E WHILE
    //? O for é geralmente usado quando se sabe o número exato de iterações, enquanto o while é usado quando a condição de parada não é conhecida antecipadamente.

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: DO WHILE
    //? O do while é uma estrutura de repetição que executa um bloco de código pelo menos uma vez, e depois verifica a condição para decidir se continua ou não.
    //* Sintaxe:
        do {
    // bloco executado ANTES da verificação // executa ao menos UMA vez
        } while (condição); //verifica a condição após executar o bloco de código
        // ponto e vírgula OBRIGATÓRIO aqui! 

    //! Quando usar o do while:
        //? Quando você quer garantir que o bloco de código seja executado pelo menos uma vez, independentemente da condição.

    //! EXEMPLO:
        let numero = 0;
        do {
            console.log("Número: " + numero);
            numero++;
        } while (numero < 5);
    // Saída: 0, 1, 2, 3, 4

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: BREAK
    //? O break é uma instrução que permite sair imediatamente de um loop ou switch, interrompendo sua execução.
    //* Sintaxe:
    while (condição) {
            // Bloco de código
        if (condição_de_parada) {
            break; // Sai do loop imediatamente
        }
    }

    //! EXEMPLO:
    for (let i = 1; i <= 10; i++) {
        if (i === 5) break; // sai do laço quando i chega em 5
            console.log(i);
    }
    console.log('Após o laço');
// Saída: 1 2 3 4 Após o laço
// (5, 6, 7, 8, 9, 10 nunca aparecem)

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: CONTINUE
    //? O continue é uma instrução que permite pular a iteração atual de um loop e continuar com a próxima iteração.
    //* Sintaxe:
    while (condição) {
        // Bloco de código
        if (condição_de_pular) {
            continue; // Pula para a próxima iteração do loop
        }
    }

    //! EXEMPLO:
    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) continue; // pula os pares
            console.log(i); // só chega aqui para os ímpares
    }
// Saída: 1 3 5 7 9
// (2, 4, 6, 8, 10 são pulados --- mas o laço não para!)

//! --------------------------------------------------------------------------------------------------------------------------------------------------------------------

//TODO: Laços aninhados
    //? Laços aninhados são loops dentro de outros loops, permitindo a execução de múltiplas iterações em diferentes níveis.
    //* Sintaxe:
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                // Bloco de código a ser executado para cada combinação de i e j
            }
        }
        
