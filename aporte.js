// PEGA AQUÍ LA URL REAL (SIN [] NI FORMATOS)
const API = "https://script.google.com/macros/s/AKfycbyYWND__TkSPqJQWQPQw1HUTQ4YnZDgm-o_gMxm8spHVWIxuzC0nxKxLy5DtAOvn0i_/exec";

const txtCI = document.getElementById("ci");
const btnBuscar = document.getElementById("buscar");

const loading = document.getElementById("loading");
const resultado = document.getElementById("resultado");
const mensaje = document.getElementById("mensaje");

const nombre = document.getElementById("nombre");
const curso = document.getElementById("curso");
const cancelado = document.getElementById("cancelado");
const descripcion = document.getElementById("descripcion");
const observacion = document.getElementById("observacion");

btnBuscar.addEventListener("click", consultar);

txtCI.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        consultar();
    }
});

function ocultarTodo(){
    loading.style.display = "none";
    resultado.style.display = "none";
    mensaje.style.display = "none";
}

async function consultar(){

    let ci = txtCI.value.trim();

    if(ci == ""){
        alert("Ingrese su número de Carnet.");
        return;
    }

    ocultarTodo();
    loading.style.display = "block";

    try{

        const respuesta = await fetch(API + "?ci=" + ci);
        const datos = await respuesta.json();

        loading.style.display = "none";

        if(datos.estado == "ok"){

            nombre.innerHTML = datos.nombre;
            curso.innerHTML = datos.curso;
            descripcion.innerHTML = datos.descripcion;
            observacion.innerHTML = datos.observacion;

            if(datos.cancelado.toUpperCase() == "SI"){
                cancelado.innerHTML = "🟢 CANCELADO";
            }else{
                cancelado.innerHTML = "🔴 PENDIENTE";
            }

            resultado.style.display = "block";

        }else{
            mensaje.style.display = "block";
        }

    }catch(error){

        loading.style.display = "none";
        mensaje.style.display = "block";

        console.log(error);
    }
}