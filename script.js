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