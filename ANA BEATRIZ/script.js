// =============================
// BANNER ROTATIVO AUTOMÁTICO
// =============================

let slides = document.querySelectorAll(".slide");
let index = 0;

// Função para trocar os slides
function trocarSlide() {

    // Remove a classe active do slide atual
    slides[index].classList.remove("active");

    // Avança para o próximo
    index++;

    // Se chegar no último, volta para o primeiro
    if (index >= slides.length) {
        index = 0;
    }

    // Ativa o novo slide
    slides[index].classList.add("active");
}

// Troca automaticamente a cada 3 segundos
setInterval(trocarSlide, 3000);