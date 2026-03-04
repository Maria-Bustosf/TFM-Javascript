//FIJACION DE BARRA NAVEGACION AL HACER SCROLL
const navbar = document.getElementById('navbar')

function scrollNavbar(){
    if(window.scrollY>80){
        navbar.classList.add('navbar-scroll')
    }else{
        navbar.classList.remove('navbar-scroll')
    }
}

window.addEventListener('scroll', scrollNavbar)



//CAJITAS DE INFORMACION DE NUESTRA HISTORIA
const cajitas = document.querySelectorAll('.historia-cajita');

function mostrarCajitas() {
    const altura = window.innerHeight * 0.8;
    cajitas.forEach(cajita => {
        const elementTop = cajita.getBoundingClientRect().top;
        if (elementTop < altura) {
            cajita.classList.add('show');
        } else {
            cajita.classList.remove('show');
        }
    });
}

window.addEventListener('scroll', mostrarCajitas);
mostrarCajitas();


//LISTA DE SERVICIOS. AL PASAR EL RATÓN POR ENCIMA SE VAN MOSTRANDO TARJETAS CON LOS PRODUCTOS
const items = document.querySelectorAll('.lista-enlaces li');
const imagen = document.getElementById('imagen-dinamica');

items.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const nuevaImagen = item.getAttribute('data-img');
        imagen.src = nuevaImagen;
    });
});

const convenio = document.querySelector('.convenio')
function mostrarConvenio(){
    const altura = window.innerHeight * 0.8;
    const elementTop = convenio.getBoundingClientRect().top
        if(elementTop < altura){
            convenio.classList.add('show')
        }else{
            convenio.classList.remove('show')
        }
    };


window.addEventListener('scroll', mostrarConvenio);
mostrarConvenio()





//ARCHIVO JSON
const contenedor1 = document.querySelector('.contenedor1')


fetch('./data/data.json')
    .then(response =>response.json())
    .then(data =>{
        
        data.medicamentos.forEach(medicamento =>{
        contenedor1.innerHTML +=`
        <div class="tarjeta">
            <h3>Fármaco - ${medicamento.farmaco}</h3>
            <span class="categoria">Tipo: ${medicamento.categoria}.</span> 
            <p>Es ${medicamento.descripcion}.</p> 
            <p>Usos: ${medicamento.usos.join(', ')}</p>
            <p>Precio: ${medicamento.precio}€. </p>
            <p>Requiere prescripción${medicamento.prescripcion? ': Sí' : ': No'}</p>
        </div>`
    })  
})

.catch(error => console.error('Error al cargar los datos:', error))



//BARRA LATERAL - HORARIOS DE APERTURA DONDE SE MUESTRA SI ESTÁ ABIERTA O NO LA FARMACIA
function estadoFarmacia() {
    const ahora = new Date();
    const dia = ahora.getDay();  
    const hora = ahora.getHours();
    const minutos = ahora.getMinutes();
    const horaActual = hora + minutos / 60;  

    let abierto = false;

    if (dia >= 1 && dia <= 5) {
        abierto = horaActual >= 9 && horaActual < 19;
    } else if (dia === 6) {
        abierto = horaActual >= 9.5 && horaActual < 13.5;
    }

    const indicador = document.getElementById('estado-farmacia');
    if (abierto) {
        indicador.textContent = '\u25CF Abierto';
        indicador.style.color = 'green';
    } else {
        indicador.textContent = '\u25CF Cerrado';
        indicador.style.color = 'red';
    }
}

estadoFarmacia();


//BARRA LATERAL - CALCULADORA DEL IMC 
const btnImc = document.getElementById('btn-imc');
const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const resultado = document.getElementById('resultado-imc');

btnImc.addEventListener('click', function() {
    const peso = parseFloat(inputPeso.value);
    const altura = parseFloat(inputAltura.value) / 100;

    if (!peso || !altura) {
        resultado.textContent = 'Introduce peso y altura';
        resultado.style.color = 'red';
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(1);
    let categoria = '';

    if (imc < 18.5) categoria = 'Bajo peso';
    else if (imc < 25) categoria = 'Peso normal';
    else if (imc < 30) categoria = 'Sobrepeso';
    else categoria = 'Obesidad';

    resultado.textContent = `IMC: ${imc} — ${categoria}`;
    resultado.classList.remove('imc-normal', 'imc-alerta');

    if (imc >= 18.5 && imc < 25) {
        resultado.classList.add('imc-normal');
    } else {
        resultado.classList.add('imc-alerta');
    }
});

inputPeso.addEventListener('input', function() {
    if (this.value.length > 3) {
        this.value = this.value.slice(0, 3);
    }
});

inputAltura.addEventListener('input', function() {
    if (this.value.length > 3) {
        this.value = this.value.slice(0, 3);
    }
});