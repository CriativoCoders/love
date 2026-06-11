// DATA DO INÍCIO DO RELACIONAMENTO

const dataNamoro = new Date("2024-01-01");

function atualizarContador(){

    const hoje = new Date();

    const diferenca = hoje - dataNamoro;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    document.getElementById("contador").innerHTML =
        dias + " dias ❤️";
}

setInterval(atualizarContador,1000);

atualizarContador();


// BOTÃO SURPRESA

const btn = document.getElementById("surpresaBtn");
const mensagem = document.getElementById("mensagem");

btn.addEventListener("click",()=>{

    if(mensagem.style.display === "block"){

        mensagem.style.display = "none";

    }else{

        mensagem.style.display = "block";

    }

});