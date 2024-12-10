
    /* parte lógica 
    https://www.youtube.com/watch?v=n8ujo9spBR4 */
let cantidadTarjetas = 12

let iconos = []
let selecciones = []
const element = document.getElementById("miElement");
const btn3 = document.getElementById("btn3");
const clickSound = document.getElementById('sound');
const clickSound_card = document.getElementById('sound_card');


generarTablero()

function cargarIconos() {
    iconos = [
        '<img src="images/card1.png">',
        '<img src="images/card2.png">',
        '<img src="images/card3.png">',
        '<img src="images/card4.png">',
        '<img src="images/card5.png">',
        '<img src="images/card6.png">',
    ]
}

function generarTablero() {
    cargarIconos()
    selecciones = []
    let tablero = document.getElementById("tablero")
    let tarjetas = []
    for (let i = 0; i < cantidadTarjetas; i++) {
        tarjetas.push(`
            <div class="area-tarjeta" onclick="seleccionarTarjeta(${i})">
                <div class="tarjeta" id="tarjeta${i}">
                    <div class="cara trasera" id="trasera${i}">
                    ${iconos[0]}
                    </div>
                    <div class="cara">
                        <img src="images/cards.png">
                    </div>
                </div>
            </div>        
        `)
        if (i % 2 == 1) {
            iconos.splice(0, 1)
        }
    }
    tarjetas.sort(() => Math.random() - 0.5)
    tablero.innerHTML = tarjetas.join(" ")
}

function seleccionarTarjeta(i) {
    let tarjeta = document.getElementById("tarjeta" + i)
    if (tarjeta.style.transform != "rotateY(180deg)") {
        tarjeta.style.transform = "rotateY(180deg)"
        selecciones.push(i)
        clickSound_card.play();
    }
    if (selecciones.length == 2) {
        deseleccionar(selecciones)
        selecciones = []

    }

}

function deseleccionar(selecciones) {
    setTimeout(() => {
        let trasera1 = document.getElementById("trasera" + selecciones[0])
        let trasera2 = document.getElementById("trasera" + selecciones[1])
        if (trasera1.innerHTML != trasera2.innerHTML) {
            let tarjeta1 = document.getElementById("tarjeta" + selecciones[0])
            let tarjeta2 = document.getElementById("tarjeta" + selecciones[1])
            tarjeta1.style.transform = "rotateY(0deg)"
            tarjeta2.style.transform = "rotateY(0deg)"
        }else{
            trasera1.style.background = "white"
            trasera2.style.background = "white"
        }
        if (verificarFin()) {
            element.classList.remove("boton2");
            element.classList.add("boton");
            btn3.classList.remove("btn3");
            btn3.classList.add("boton3");
        }
    }, 1000);
}

function verificarFin(){
    for (let i = 0; i < cantidadTarjetas; i++) {
        let trasera = document.getElementById("trasera" + i)
        if (trasera.style.background != "white") {
            return false;
        }
    }
    return true;
}

element.addEventListener('click', function(){
    clickSound.play();

    clickSound.onended = function() {
        window.location.href = '../4/index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});