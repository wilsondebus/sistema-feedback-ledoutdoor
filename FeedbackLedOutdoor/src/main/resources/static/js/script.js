// ==========================================
// LED OUTDOOR - FEEDBACK
// ==========================================

// Elementos do HTML

const feedbackForm = document.getElementById("feedbackForm");
const feedbackCard = document.getElementById("feedbackCard");
const successCard = document.getElementById("successCard");

const vendedorSelect = document.getElementById("vendedor");
const comentario = document.getElementById("comentario");
const charCount = document.getElementById("charCount");

const stars = document.querySelectorAll(".star");
const starsContainer = document.getElementById("stars");
const ratingText = document.getElementById("ratingText");
const zeroRating = document.getElementById("zeroRating");

const submitButton = document.getElementById("submitButton");
const buttonText = document.getElementById("buttonText");
const errorMessage = document.getElementById("errorMessage");

const particles = document.getElementById("particles");

// Variáveis de controle

let notaSelecionada = null;
let enviando = false;

// Mensagens das avaliações

const mensagens = {
    0: "Péssimo",
    1: "Muito ruim",
    2: "Ruim",
    3: "Regular",
    4: "Muito bom",
    5: "Excelente!"
};

// ==========================================
// CARREGAR VENDEDORES DO BANCO
// ==========================================

async function carregarVendedores() {

    try {

        const response = await fetch("/api/vendedores");

        if (!response.ok) {
            throw new Error("Erro ao carregar vendedores.");
        }

        const vendedores = await response.json();

        vendedores.forEach(vendedor => {

            const option = document.createElement("option");

            option.value = vendedor.id;
            option.textContent = vendedor.nome;

            vendedorSelect.insertBefore(
                option,
                vendedorSelect.querySelector('[value="empresa"]')
            );

        });

    } catch (error) {

        console.error(error);

        mostrarErro(
            "Não foi possível carregar os vendedores. " +
            "Atualize a página e tente novamente."
        );

    }
}

// ==========================================
// SISTEMA DE ESTRELAS
// ==========================================

function atualizarEstrelas(nota) {

    stars.forEach(star => {

        const valor = Number(star.dataset.value);

        star.classList.toggle(
            "active",
            nota !== null && valor <= nota
        );

        star.setAttribute(
            "aria-pressed",
            String(valor === nota)
        );

    });

    zeroRating.classList.toggle(
        "active",
        nota === 0
    );

    zeroRating.setAttribute(
        "aria-pressed",
        String(nota === 0)
    );

}

function selecionarNota(nota) {

    notaSelecionada = nota;

    atualizarEstrelas(nota);

    ratingText.textContent = mensagens[nota];

    limparErro();

    // Animação das estrelas selecionadas

    stars.forEach(star => {

        const valor = Number(star.dataset.value);

        star.classList.remove("pop");

        if (valor <= nota) {

            setTimeout(() => {

                if (notaSelecionada === nota) {
                    star.classList.add("pop");
                }

            }, valor * 45);

        }

    });

}

// Eventos das estrelas

stars.forEach(star => {

    star.addEventListener("click", () => {

        const nota = Number(star.dataset.value);

        selecionarNota(nota);

    });

    // Pré-visualização ao passar o mouse

    star.addEventListener("mouseenter", () => {

        if (!window.matchMedia("(hover: hover)").matches) {
            return;
        }

        const nota = Number(star.dataset.value);

        stars.forEach(item => {

            const valor = Number(item.dataset.value);

            item.classList.remove("active");
            item.classList.toggle("preview", valor <= nota);

        });

        ratingText.textContent = mensagens[nota];

    });

    star.addEventListener("animationend", () => {

        star.classList.remove("pop");

    });

});

// Restaurar a nota selecionada ao retirar o mouse

starsContainer.addEventListener("mouseleave", () => {

    stars.forEach(star => {

        star.classList.remove("preview");

    });

    atualizarEstrelas(notaSelecionada);

    ratingText.textContent =
        notaSelecionada === null
            ? "Selecione sua avaliação"
            : mensagens[notaSelecionada];

});

// Avaliação com zero estrelas

zeroRating.addEventListener("click", () => {

    selecionarNota(0);

});

// ==========================================
// CONTADOR DE CARACTERES
// ==========================================

comentario.addEventListener("input", () => {

    charCount.textContent = comentario.value.length;

});

// ==========================================
// MENSAGENS DE ERRO
// ==========================================

function mostrarErro(mensagem) {

    errorMessage.textContent = mensagem;
    errorMessage.hidden = false;

}

function limparErro() {

    errorMessage.textContent = "";
    errorMessage.hidden = true;

}

// ==========================================
// CONTROLE DO BOTÃO DE ENVIO
// ==========================================

function alterarEstadoEnvio(carregando) {

    enviando = carregando;

    submitButton.disabled = carregando;
    vendedorSelect.disabled = carregando;
    comentario.disabled = carregando;
    zeroRating.disabled = carregando;

    stars.forEach(star => {
        star.disabled = carregando;
    });

    buttonText.textContent = carregando
        ? "Enviando avaliação..."
        : "Enviar avaliação";

}

// ==========================================
// ENVIAR AVALIAÇÃO PARA O SPRING BOOT
// ==========================================

feedbackForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (enviando) {
        return;
    }

    limparErro();

    // Validar vendedor

    if (vendedorSelect.value === "") {

        mostrarErro("Selecione quem você deseja avaliar.");

        return;
    }

    // Validar nota

    if (notaSelecionada === null) {

        mostrarErro("Selecione uma nota de 0 a 5 estrelas.");

        return;
    }

    // Criar objeto que será enviado para a API

    const avaliacao = {

        vendedorId:
            vendedorSelect.value === "empresa"
                ? null
                : Number(vendedorSelect.value),

        nota: notaSelecionada,

        comentario: comentario.value.trim()

    };

    alterarEstadoEnvio(true);

    try {

        const response = await fetch("/api/avaliacoes", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(avaliacao)

        });

        if (!response.ok) {

            if (response.status === 400) {

                throw new Error(
                    "Verifique os dados da avaliação."
                );

            }

            throw new Error(
                "Não foi possível enviar sua avaliação."
            );

        }

        // Exibir confirmação após o cadastro

        exibirSucesso();

    } catch (error) {

        console.error(error);

        mostrarErro(
            error.message +
            " Tente novamente."
        );

    } finally {

        alterarEstadoEnvio(false);

    }

});

// ==========================================
// TELA DE SUCESSO
// ==========================================

function exibirSucesso() {

    feedbackCard.hidden = true;
    successCard.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    criarParticulas();

}

// ==========================================
// ANIMAÇÃO DE PARTÍCULAS LED
// ==========================================

function criarParticulas() {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    particles.innerHTML = "";

    const quantidade = 45;

    for (let i = 0; i < quantidade; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const angulo = Math.random() * Math.PI * 2;

        const distancia = 80 + Math.random() * 170;

        const x = Math.cos(angulo) * distancia;

        const y = Math.sin(angulo) * distancia;

        particle.style.setProperty("--x", `${x}px`);
        particle.style.setProperty("--y", `${y}px`);

        particle.style.animationDelay =
            `${Math.random() * 0.3}s`;

        particles.appendChild(particle);

    }

    setTimeout(() => {

        particles.innerHTML = "";

    }, 2000);

}

// ==========================================
// INICIALIZAÇÃO DO SITE
// ==========================================

carregarVendedores();