//VALIDACION FORMULARIO 1

const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const apellido = document.getElementById('apellido');
const telefono = document.getElementById('telefono');
const email = document.getElementById('email');
const privacidad = document.getElementById("privacidad");
const btnEnviar = document.getElementById("btn-enviar");
const btnReset = document.getElementById("btn-reset");


console.log('formulario:', formulario);
    console.log('nombre:', nombre);
    console.log('apellido:', apellido);
    console.log('telefono:', telefono);
    console.log('email:', email);

let valida = {
    nombre: false,
    apellido: false,
    telefono: false,
    email: false,
}


function setErrorFor(input, message){
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');
    formControl.className = 'form-control error';
    small.innerText = message
}

function setSuccessFor(input){
    const formControl = input.parentElement;
    formControl.className = 'form-control success'
}


nombre.addEventListener('blur', () =>{
    let name_re = /^[a-zA-Z ]{2,15}$/;
    if(nombre.value == '' || nombre.value == null){
        valida.nombre = false;
        setErrorFor(nombre, 'No se puede dejar el nombre vacío');
    }else{
        if(!name_re.exec(nombre.value)){
            valida.nombre = false;
            setErrorFor(nombre, 'El nombre tiene que tener entre 2-15 caracteres y no se permiten números');
        }else{
            valida.nombre=true;
            setSuccessFor(nombre)
        }
    }
})

apellido.addEventListener('blur', () =>{
    let apellido_re = /^[a-zA-Z ]{2,40}$/;
    if(apellido.value == '' || apellido.value == null){
        valida.apellido = false;
        setErrorFor(apellido, 'No se puede dejar el apellido vacío');
    }else{
        if(!apellido_re.exec(apellido.value)){
            valida.apellido = false;
            setErrorFor(apellido, 'La apellido tiene que tener entre 2 y 40 caracteres y solo se permiten letras');
        }else{
            valida.apellido=true;
            setSuccessFor(apellido)
        }
    }
})

telefono.addEventListener('blur', () =>{
    let telefono_re = /^[0-9]{9}$/;
    if(telefono.value == '' || telefono.value == null){
        valida.telefono = false;
        setErrorFor(telefono, 'No se puede dejar el teléfono vacío');
    }else{
        if(!telefono_re.exec(telefono.value)){
            valida.telefono = false;
            setErrorFor(telefono, 'El teléfono solo puede tener 9 números');
        }else{
            valida.telefono=true;
            setSuccessFor(telefono) 
        }
    }
})

email.addEventListener('blur', () =>{
    let email_re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if(email.value == '' || email.value == null){
        valida.email = false;
        setErrorFor(email, 'No se puede dejar el email vacío');
    }else{
        if(!email_re.exec(email.value)){
            valida.email = false;
            setErrorFor(email, 'Ingrese un email válido');
        }else{
            valida.email=true;
            setSuccessFor(email) 
        }
    }
})



// VALIDACION FORMULARIO 2 Y 3 - PRESUPUESTO + EXTRAS
const selectProducto = document.getElementById("seleccion-productos");
const extras = document.querySelectorAll(".checkbox-extra");
const plazoValor = document.getElementById("plazo-valor");
const plazoUnidad = document.getElementById("plazo-unidad");
const bdProductos = document.getElementById("bd-productos");
const bdExtras = document.getElementById("bd-extras");
const bdDescuento = document.getElementById("bd-descuento");
const bdDescuentoRow = document.getElementById("bd-descuento-row");
const totalNum = document.getElementById("total-num");

function precioProducto() {
    let precio = 0;
    if (selectProducto.value === "producto1") precio = 30;
    else if (selectProducto.value === "producto2") precio = 25;
    else if (selectProducto.value === "producto3") precio = 45;
    else if (selectProducto.value === "producto4") precio = 15;
    return precio;
}

function precioExtras() {
    let totalExtras = 0;
    extras.forEach(function(extra) {
        if (extra.checked) {
            totalExtras += parseInt(extra.value);
        }
    });
    return totalExtras;
}

// Descuento automático según meses introducidos
function calcularDescuento(total) {
    let valor = parseInt(plazoValor.value) || 1;
    if (valor >= 12) return total * 0.15; // 15%
    if (valor >= 6)  return total * 0.10; // 10%
    if (valor >= 3)  return total * 0.05; // 5%
    return 0;
}

function actualizarPresupuesto() {
    let precioBase = precioProducto();
    let precioConExtras = precioExtras();
    let duracion = parseInt(plazoValor.value) || 1;

    let subtotal = (precioBase + precioConExtras) * duracion;
    let descuento = calcularDescuento(subtotal);
    let totalFinal = subtotal - descuento;

    bdProductos.textContent = (precioBase * duracion) + " €";
    bdExtras.textContent = (precioConExtras * duracion) + " €";

    if (descuento > 0) {
        bdDescuentoRow.style.display = "flex";
        bdDescuento.textContent = "- " + descuento.toFixed(2) + " €";
    } else {
        bdDescuentoRow.style.display = "none";
    }

    totalNum.textContent = totalFinal.toFixed(2) + " €";
}

selectProducto.addEventListener("change", actualizarPresupuesto);

extras.forEach(function(extra) {
    extra.addEventListener("change", actualizarPresupuesto);
});

plazoValor.addEventListener("input", actualizarPresupuesto);
plazoUnidad.addEventListener("change", actualizarPresupuesto);


btnEnviar.addEventListener("click", function (e) {
    e.preventDefault();

    if (!privacidad.checked) {
        alert("Debes aceptar la política de privacidad");
        return;
    }

nombre.dispatchEvent(new Event('blur'));
apellido.dispatchEvent(new Event('blur'));
telefono.dispatchEvent(new Event('blur'));
email.dispatchEvent(new Event('blur'));

   let errorV = false;
   for (const propiedad in valida) {
        if (valida[propiedad] === false) {
           errorV = true;
        }
    }

   if (!errorV) {
       alert("Formulario enviado correctamente");
            formulario.reset();
                resetearTodo();
    } else {
        alert("Todos los campos del formulario deben estar completados");
}
});

btnReset.addEventListener("click", function () {
   formulario.reset();
   resetearTodo();
});

function resetearTodo() {
console.log('resetearTodo ejecutado')
    valida.nombre = false;
    valida.apellido = false;
    valida.telefono = false;
    valida.email = false;

   document.querySelectorAll(".form-control").forEach(function (control) {
        control.className = "form-control";
});

    bdProductos.textContent = "0 €";
    bdExtras.textContent = "0 €";
    bdDescuentoRow.style.display = "none";
    totalNum.textContent = "0 €";

    selectProducto.value = "opcion0";
    extras.forEach(function (extra) {
        extra.checked = false;
    });

    plazoValor.value = 1;
}
