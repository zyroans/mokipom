function iniciarJuego() {
  const botonMascotaAliada = document.getElementById("boton-seleccion-mascota");
  botonMascotaAliada.addEventListener("click", seleccionMascotaAliada);
}
function seleccionMascotaAliada() {
  alert("seleccionaste tu mascota");
}

window.addEventListener("load", iniciarJuego);
