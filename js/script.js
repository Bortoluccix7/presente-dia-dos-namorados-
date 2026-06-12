
//timer de relacionamento
const inicio = new Date("2026-03-27T00:00:00");

function atualizarTimer() {
    const agora = new Date();

    let diff = agora - inicio;

    const segundos = Math.floor(diff / 1000) % 60;
    const minutos = Math.floor(diff / (1000 * 60)) % 60;
    const horas = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("dias").innerText = dias;
    document.getElementById("horas").innerText = horas;
    document.getElementById("minutos").innerText = minutos;
    document.getElementById("segundos").innerText = segundos;
}

setInterval(atualizarTimer, 1000);
atualizarTimer();

//Botão “Abrir nossa história”

document.getElementById("btnIniciar").addEventListener("click", function () {

    // rola até a música (ou você pode mudar pra carta)
    document.querySelector("iframe").scrollIntoView({
        behavior: "smooth"
    });

});

//efeito leve de clique

document.getElementById("btnIniciar").addEventListener("click", function () {

    this.innerText = "❤️";

    // pausa curta emocional
    setTimeout(() => {

        // sobe mais devagar pra dar tempo de perceber o site
        const alvo = document.querySelector("iframe");

        const topo = alvo.getBoundingClientRect().top + window.pageYOffset;

        window.scrollTo({
            top: topo - 120,
            behavior: "smooth"
        });

    }, 900);

});