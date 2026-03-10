const btn = document.getElementById("btn");
btn.addEventListener("click", gerarTexto);

function gerarTexto() {
    const valor = document.getElementById("numero").value;
    for(let i = 1; i <= valor; i++) {
        quad = document.createElement("div");
        quad.classList.add('quad');
        document.body.appendChild(quad);
    }
}

const botao = document.getElementById("botao");
botao.addEventListener("click", ()=> {
    nomes.forEach((nomes) => {
        alert("Olá! " + nomes + "! Seja bem vindo(a)!")
    })

    const nomes = ["Ana", "João", "Carlos"];
    nomes.forEach((nomes) => {
        console.log("Olá, " + nomes + "! Seja bem vindo!")
    })
});

function contarPares() {
    const numeros = [1, 4, 7, 10, 13, 16]
    let contador = 0

    numeros.forEach(numero => {
        if(numero %2 === 0) {
            contador ++
        }
    })
}