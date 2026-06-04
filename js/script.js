const faixaGaleria = document.querySelector(".galeria-faixa");
const setaEsquerda = document.querySelector(".seta-esquerda");
const setaDireita = document.querySelector(".seta-direita");

setaDireita.addEventListener("click", () => {
    faixaGaleria.scrollBy({
        left: 420,
        behavior: "smooth"
    });
});

setaEsquerda.addEventListener("click", () => {
    faixaGaleria.scrollBy({
        left: -420,
        behavior: "smooth"
    });
});

// LIGHTBOX

const imagensGaleria = document.querySelectorAll(".galeria-faixa img");
const lightbox = document.getElementById("lightbox");
const imagemLightbox = document.getElementById("imagem-lightbox");
const fecharLightbox = document.querySelector(".fechar-lightbox");

imagensGaleria.forEach((imagem, index) => {

    imagem.addEventListener("click", () => {
        
        if (window.innerWidth <= 768) return;

        imagemAtual = index;

        imagemLightbox.src = imagensGaleria[imagemAtual].src;

        lightbox.classList.add("ativo");

    });

});

fecharLightbox.addEventListener("click", () => {

   lightbox.classList.remove("ativo");

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.classList.remove("ativo");

    }

});
// AUTO SLIDE GALERIA COM PAUSA NO MOUSE

let autoSlide;

function iniciarAutoSlide(){
    autoSlide = setInterval(() => {
        faixaGaleria.scrollBy({
            left: 420,
            behavior: "smooth"
        });

        if (
            faixaGaleria.scrollLeft + faixaGaleria.clientWidth >=
            faixaGaleria.scrollWidth - 10
        ) {
            faixaGaleria.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        }
    }, 4000);
}

function pararAutoSlide(){
    clearInterval(autoSlide);
}

iniciarAutoSlide();

faixaGaleria.addEventListener("mouseenter", pararAutoSlide);
faixaGaleria.addEventListener("mouseleave", iniciarAutoSlide);
// INDICADORES DA GALERIA

const indicadores = document.querySelectorAll(".indicador");

function atualizarIndicadores(){
    const posicaoAtual = Math.round(faixaGaleria.scrollLeft / 420);

    indicadores.forEach((indicador) => {
        indicador.classList.remove("ativo");
    });

    if(indicadores[posicaoAtual]){
        indicadores[posicaoAtual].classList.add("ativo");
    }
}

faixaGaleria.addEventListener("scroll", atualizarIndicadores);

indicadores.forEach((indicador, index) => {
    indicador.addEventListener("click", () => {
        faixaGaleria.scrollTo({
            left: index * 420,
            behavior: "smooth"
        });
    });
});
// SETAS DO LIGHTBOX

const setaLightboxEsquerda = document.querySelector(".seta-lightbox-esquerda");
const setaLightboxDireita = document.querySelector(".seta-lightbox-direita");

let imagemAtual = 0;

function mostrarImagemLightbox(){
    imagemLightbox.src = imagensGaleria[imagemAtual].src;
}

setaLightboxDireita.addEventListener("click", (e) => {

    e.stopPropagation();

    imagemAtual++;

    if(imagemAtual >= imagensGaleria.length){
        imagemAtual = 0;
    }

    mostrarImagemLightbox();

});

setaLightboxEsquerda.addEventListener("click", (e) => {

    e.stopPropagation();

    imagemAtual--;

    if(imagemAtual < 0){
        imagemAtual = imagensGaleria.length - 1;
    }

    mostrarImagemLightbox();

});

document.addEventListener("keydown", (e) => {

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            setaLightboxDireita.click();
        }

        if(e.key === "ArrowLeft"){
            setaLightboxEsquerda.click();
        }

        if(e.key === "Escape"){
            lightbox.style.display = "none";
        }

    }

});


const botaoMenu = document.getElementById("botao-menu");
const menuMobile = document.getElementById("menu-mobile");

botaoMenu.addEventListener("click", () => {
    menuMobile.classList.toggle("ativo");
});
const linksMenu = document.querySelectorAll("#menu-mobile a");

linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        menuMobile.classList.remove("ativo");
    });
});