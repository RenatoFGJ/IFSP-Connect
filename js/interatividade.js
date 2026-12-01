/* imagens aumentam com o mouse por cima */ 

document.addEventListener("DOMContentLoaded", function() {

    let imagens = document.querySelectorAll("main img");

    for (let imagem of imagens) {

        imagem.style.transition = "transform 0.3s ease";

        imagem.addEventListener("mouseenter", function() {
            imagem.style.transform = "scale(1.35)";
        });

        imagem.addEventListener("mouseleave", function() {
            imagem.style.transform = "scale(1)";
        });

    }

});

/* Pesquisa de professores pelo nome */

function pesquisarProfessor() {

    let pesquisa = document.getElementById("pesquisa-professor").value.toLowerCase();

    let professores = document.querySelectorAll(".lista-professores li");

    for (let professor of professores) {

        let nome = professor.querySelector("a").innerText.toLowerCase();

        if (nome.includes(pesquisa)) {
            professor.style.display = "";
        } else {
            professor.style.display = "none";
        }

    }
}

/* ----- Destaque das linhas da tabela ------ */

let linhasTabela = document.querySelectorAll("#t1 tr");

for (let linha of linhasTabela) {

    // Não altera o cabeçalho da tabela
    if (!linha.querySelector("th")) {

        linha.addEventListener("mouseenter", function() {
            linha.style.backgroundColor = "#dcebd2";
        });

        linha.addEventListener("mouseleave", function() {
            linha.style.backgroundColor = "";
        });

    }
}


/* -------- Controle do tamanho dos textos -------- */

let tamanhoFonte = 18;

function aumentarFonte() {

    if (tamanhoFonte < 26) {
        tamanhoFonte += 2;
        alterarFonte();
    }

}

function diminuirFonte() {

    if (tamanhoFonte > 14) {
        tamanhoFonte -= 2;
        alterarFonte();
    }

}

function restaurarFonte() {

    tamanhoFonte = 18;
    alterarFonte();

}

function alterarFonte() {

    let textos = document.querySelectorAll("main p");

    for (let texto of textos) {
        texto.style.fontSize = tamanhoFonte + "px";
    }

}


/* ------ Barra de progresso da leitura --------- */

let barraProgresso = document.getElementById("barra-progresso");

if (barraProgresso) {

    window.addEventListener("scroll", function() {

        let rolagem = window.scrollY;

        let alturaPagina = document.documentElement.scrollHeight
                         - window.innerHeight;

        let porcentagem = 0;

        if (alturaPagina > 0) {
            porcentagem = (rolagem / alturaPagina) * 100;
        }

        barraProgresso.style.width = porcentagem + "%";

    });

}