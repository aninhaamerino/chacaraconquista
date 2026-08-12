/* =========================================================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================================================= */

const elementos = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observer.unobserve(entrada.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


elementos.forEach((elemento) => {

    observer.observe(elemento);

});



/* =========================================================
   FORMULÁRIO DE RESERVA
========================================================= */

const formulario = document.querySelector("#formReserva");


formulario.addEventListener("submit", (event) => {

    event.preventDefault();


    const checkin = document.querySelector("#checkin").value;

    const checkout = document.querySelector("#checkout").value;

    const adultos = document.querySelector("#adultos").value;

    const criancas = document.querySelector("#criancas").value;


    if (!checkin || !checkout) {

        alert("Selecione as datas de check-in e check-out.");

        return;

    }


    if (checkout <= checkin) {

        alert("A data de checkout deve ser posterior ao check-in.");

        return;

    }


    console.log("Reserva:");

    console.log({
        checkin,
        checkout,
        adultos,
        criancas
    });


    alert(
        "Dados recebidos! Agora vamos consultar os pacotes disponíveis."
    );

});



/* =========================================================
   CARROSSEL DE PACOTES
   (scroll nativo — toque, inércia e encaixe ficam
   por conta do próprio navegador via scroll-snap;
   aqui só sincronizamos setas e indicadores)
========================================================= */

const carrosselPacotes = document.querySelector("#carouselPacotes");


if (carrosselPacotes) {

    const trilho = carrosselPacotes.querySelector(".pacotes-trilho");

    const slides = Array.from(
        trilho.querySelectorAll(".pacotes-slide")
    );

    const indicadores = Array.from(
        carrosselPacotes.querySelectorAll(".carousel-indicators button")
    );

    const botaoAnterior = carrosselPacotes.querySelector(
        ".carousel-control-prev"
    );

    const botaoProximo = carrosselPacotes.querySelector(
        ".carousel-control-next"
    );


    let indiceAtual = 0;


    const irParaSlide = (indice) => {

        const alvo = slides[indice];

        if (!alvo) return;

        trilho.scrollTo({
            left: alvo.offsetLeft,
            behavior: "smooth"
        });

    };


    botaoAnterior.addEventListener("click", () => {

        irParaSlide(Math.max(indiceAtual - 1, 0));

    });


    botaoProximo.addEventListener("click", () => {

        irParaSlide(Math.min(indiceAtual + 1, slides.length - 1));

    });


    indicadores.forEach((botao, indice) => {

        botao.addEventListener("click", () => irParaSlide(indice));

    });


    // Observa qual slide está centralizado no trilho
    // (funciona tanto arrastando com o dedo quanto
    // clicando nas setas/indicadores) e mantém as
    // setas e bolinhas sincronizadas com ele.

    const observadorSlides = new IntersectionObserver(

        (entradas) => {

            entradas.forEach((entrada) => {

                if (!entrada.isIntersecting) return;


                const indice = slides.indexOf(entrada.target);

                if (indice === -1) return;


                indiceAtual = indice;


                indicadores.forEach((botao, i) => {

                    botao.classList.toggle("active", i === indice);

                });


                botaoAnterior.disabled = indice === 0;

                botaoProximo.disabled = indice === slides.length - 1;

            });

        },

        {
            root: trilho,
            threshold: 0.6
        }

    );


    slides.forEach((slide) => observadorSlides.observe(slide));

}