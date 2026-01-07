// ===============================
// QUIZ INTERATIVO - JAVASCRIPT
// ===============================

// Respostas corretas
const respostasCorretas = {
    pergunta1: "HTML",
    pergunta2: "domínio",
    pergunta3: null, // senha forte (mínimo 8 caracteres)
    pergunta4: "1991",
    pergunta5: ["JavaScript", "Java"],
    pergunta6: ".html",
    pergunta7: "type",
    pergunta8: "java"
};

// Elementos principais
const btnFinalizar = document.getElementById("btnFinalizar");
const resultadoSection = document.getElementById("resultado");
const pontuacaoTexto = document.getElementById("pontuacaoTexto");

// Evento do botão
btnFinalizar.addEventListener("click", () => {
    let pontuacao = 0;

    // Limpa animação anterior (caso clique novamente)
    resultadoSection.classList.remove("mostrar");

    // ===============================
    // PERGUNTA 1 - RADIO
    // ===============================
    const p1 = document.querySelector('input[name="pergunta1"]:checked');
    if (p1 && p1.value === respostasCorretas.pergunta1) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 2 - TEXTO
    // ===============================
    const p2 = document.getElementById("p2").value.trim().toLowerCase();
    if (p2 === respostasCorretas.pergunta2) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 3 - SENHA
    // ===============================
    const p3 = document.getElementById("p3").value;
    if (p3.length >= 8) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 4 - ANO
    // ===============================
    const p4 = document.getElementById("p4").value;
    if (p4 === respostasCorretas.pergunta4) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 5 - CHECKBOX
    // ===============================
    const selecionados = Array.from(
        document.querySelectorAll('input[type="checkbox"]:checked')
    ).map(cb => cb.value);

    if (
        selecionados.includes("JavaScript") &&
        selecionados.includes("Java") &&
        selecionados.length === 2
    ) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 6 - FILE
    // ===============================
    const p6 = document.getElementById("p6").files[0];
    if (p6 && p6.name.endsWith(respostasCorretas.pergunta6)) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 7 - SELECT
    // ===============================
    const p7 = document.getElementById("p7").value;
    if (p7 === respostasCorretas.pergunta7) {
        pontuacao++;
    }

    // ===============================
    // PERGUNTA 8 - IMAGEM
    // ===============================
    const p8 = document.getElementById("p8").value.trim().toLowerCase();
    if (p8 === respostasCorretas.pergunta8) {
        pontuacao++;
    }

    // ===============================
    // MOSTRAR RESULTADO COM ANIMAÇÃO
    // ===============================
    setTimeout(() => {
        resultadoSection.classList.add("mostrar");
    }, 100);

    pontuacaoTexto.innerHTML = `
        Você acertou <strong>${pontuacao} de 8</strong> perguntas.
    `;
});
