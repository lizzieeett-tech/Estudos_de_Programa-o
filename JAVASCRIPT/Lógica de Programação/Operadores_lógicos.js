//TODO: && --> (AND Lógico) Serve para unir duas ou mais condições dentro de um código.
    //? Para que o resultado seja verdadeiro, todas as condições precisam ser verdadeiras.
    //* Sintaxe:
        condição1 && condição2
        condição1 && condição2 && condição3

    //! EXEMPLO:
        let usuario = "admin";
        let senha = "123";
    if (usuario === "admin" && senha === "123") {
        alert("Login feito com sucesso!");
    } else {
        alert("Usuário ou senha incorretos."); }

//TODO: || --> (OR Lógico) Serve para unir duas ou mais condições dentro de um código.
    //? Para que o resultado seja verdadeiro, apenas uma das condições precisa ser verdadeira.
    //* Sintaxe:
        condição1 || condição2
        condição1 || condição2 || condição3

    //! EXEMPLO:
        let idade = 17
        let estudante = false
    // As variáveis determinam o resultado, somente se as duas forem falsas o else é ativado.
    if (idade < 18 || estudante === true) {
        alert("Entrada grátis"); 
    } else {
        alert("Paga entrada inteira"); }

//TODO: ! --> (NOT Lógico) Serve para inverter o valor.
    //? Para que o resultado seja verdadeiro, a condição precisa ser falsa.
    //* Sintaxe:
        //true = false ; false = true 
    //! EXEMPLO:
        let logado = true;
            if (!logado) {
                alert("Por favor, faça o login!");
            } else {
                alert("Você está logado!"); }
