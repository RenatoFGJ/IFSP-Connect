"use strict";

/*
=========================================================
 ARQUIVO: formatacao.js

 PROJETO: IFSP CONNECT

 FUNCIONALIDADES:

 1. Identifica os elementos que recebem animações.
 2. Controla as animações conforme a rolagem.
 3. Repete as animações quando o conteúdo volta à tela.
 4. Controla a barra de progresso da página.
 5. Controla o botão de voltar ao topo.
 6. Respeita as preferências de acessibilidade.

 IMPORTANTE:

 As propriedades visuais estão no formatacao.css.

 O jogo Eclipse Run e os controles do Arduino
 não recebem animações diretamente deste arquivo.
=========================================================
*/

document.addEventListener("DOMContentLoaded", () => {


    // =====================================================
    // 1. VERIFICAR PREFERÊNCIAS DE ACESSIBILIDADE
    // =====================================================

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =====================================================
    // 2. IDENTIFICAR OS ELEMENTOS DE CADA PÁGINA
    // =====================================================

    const elementosProjeto = [
        ...document.querySelectorAll(
            ".intuito-do-projeto, " +
            ".logo-do-projeto, " +
            ".resumo-do-projeto"
        )
    ];

    const elementosEstrutura = [
        ...document.querySelectorAll(
            ".materiais-do-projeto li, " +
            ".materiais-do-projeto img, " +
            ".materiais-do-projeto p, " +
            ".conteudo-ldr"
        )
    ];

    const elementosIntegracao = [
        ...document.querySelectorAll(
            ".monitor-lux"
        )
    ];

    const elementosAnimados = [...new Set([
        ...elementosProjeto,
        ...elementosEstrutura,
        ...elementosIntegracao
    ])];


    // =====================================================
    // 3. TIPOS DE ANIMAÇÃO
    // =====================================================

    const tiposAnimacao = [
        "fx-from-bottom",
        "fx-from-left",
        "fx-from-right",
        "fx-zoom"
    ];


    // =====================================================
    // 4. OBSERVAR A ROLAGEM DA PÁGINA
    // =====================================================

    if (
        !movimentoReduzido &&
        "IntersectionObserver" in window
    ) {

        const observador = new IntersectionObserver(

            (entradas) => {

                entradas.forEach((entrada) => {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add(
                            "fx-visible"
                        );

                    } else {

                        entrada.target.classList.remove(
                            "fx-visible"
                        );

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );


        // Adiciona as classes de animação aos elementos.

        elementosAnimados.forEach((elemento, indice) => {

            const tipo = indice % tiposAnimacao.length;

            elemento.classList.add(
                "fx-scroll-item",
                tiposAnimacao[tipo]
            );

            elemento.style.transitionDelay =
                `${tipo * 90}ms`;

            observador.observe(elemento);

        });

    }


    // =====================================================
    // 5. CRIAR A BARRA DE PROGRESSO
    // =====================================================

    let barra = document.getElementById(
        "progresso-rolagem"
    );

    if (!barra) {

        barra = document.createElement("div");

        barra.id = "progresso-rolagem";

        barra.setAttribute("aria-hidden", "true");

        document.body.appendChild(barra);

    }


    // =====================================================
    // 6. ATUALIZAR A BARRA DE PROGRESSO
    // =====================================================

    let ticking = false;

    function atualizarProgresso() {

        const alturaTotal =
            document.documentElement.scrollHeight;

        const alturaVisivel =
            window.innerHeight;

        const alturaRolavel =
            alturaTotal - alturaVisivel;

        const posicaoAtual =
            window.scrollY;

        let porcentagem = 0;

        if (alturaRolavel > 0) {

            porcentagem =
                (posicaoAtual / alturaRolavel) * 100;

        }

        porcentagem = Math.max(
            0,
            Math.min(porcentagem, 100)
        );

        barra.style.width = `${porcentagem}%`;

        ticking = false;

    }


    // Atualiza durante a rolagem.

    window.addEventListener("scroll", () => {

        if (!ticking) {

            ticking = true;

            window.requestAnimationFrame(
                atualizarProgresso
            );

        }

    }, {
        passive: true
    });


    // Atualiza quando a janela muda de tamanho.

    window.addEventListener(
        "resize",
        atualizarProgresso
    );


    // Atualiza após o carregamento das imagens.

    window.addEventListener(
        "load",
        atualizarProgresso
    );


    // Atualização inicial.

    atualizarProgresso();


    // =====================================================
    // 7. BOTÃO VOLTAR AO TOPO
    // =====================================================

    const botoesTopo = document.querySelectorAll(
        ".botãoinício, .botao-inicio"
    );

    botoesTopo.forEach((botao) => {

        botao.addEventListener("click", (evento) => {

            evento.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: movimentoReduzido
                    ? "instant"
                    : "smooth"

            });

        });

    });

});