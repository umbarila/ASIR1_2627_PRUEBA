
// Pequeña interacción para recomendar una bebida al azar.
function recomendarBebida(){
 const bebidas=[
  "Supernova de Medianoche: ginebra, saúco, lima y cava.",
  "Luna Cuántica: vodka cítrico, hibisco y pomelo.",
  "Bourbon de la Frontera: bourbon, arce y naranja.",
  "Brisa de Lumbre 0,0%: mango, maracuyá y hierbabuena."
 ];
 const caja=document.getElementById("recomendacion");
 const texto=document.getElementById("recTexto");
 if(caja && texto){texto.textContent=bebidas[Math.floor(Math.random()*bebidas.length)];caja.classList.remove("d-none");}
}

// Rellena el contenido del modal de sectores usando los atributos del botón.
document.addEventListener("DOMContentLoaded",function(){
 const zonaModal=document.getElementById("zonaModal");
 if(zonaModal){
  zonaModal.addEventListener("show.bs.modal",function(event){
   const boton=event.relatedTarget;
   document.getElementById("zonaTitulo").textContent=boton.getAttribute("data-titulo");
   document.getElementById("zonaTexto").textContent=boton.getAttribute("data-texto");
  });
 }
 const tipo=document.getElementById("tipo");
 const cantidad=document.getElementById("cantidad");
 if(tipo && cantidad){
  const precios={completa:65,madrugada:45,vip:320};
  const nombres={completa:"El Último Brindis",madrugada:"Pase de Madrugada",vip:"Campamento VIP · 4 personas"};
  function actualizar(){
   const n=Math.max(1,Math.min(10,parseInt(cantidad.value,10)||1));
   cantidad.value=n;
   document.getElementById("ticketNombre").textContent=(document.getElementById("nombre").value.trim()||"VIAJERO ANÓNIMO").toUpperCase();
   document.getElementById("ticketTipo").textContent=nombres[tipo.value];
   document.getElementById("ticketCantidad").textContent="x"+n;
   document.getElementById("ticketTotal").textContent=(precios[tipo.value]*n)+" €";
  }
  ["input","change"].forEach(evt=>{tipo.addEventListener(evt,actualizar);cantidad.addEventListener(evt,actualizar);document.getElementById("nombre").addEventListener(evt,actualizar);});
  const params=new URLSearchParams(window.location.search);
  if(params.get("tipo") && nombres[params.get("tipo")]) tipo.value=params.get("tipo");
  actualizar();
  document.getElementById("formReserva").addEventListener("submit",function(e){
   e.preventDefault();actualizar();
   document.getElementById("modalNombre").textContent=document.getElementById("nombre").value.trim();
   bootstrap.Modal.getOrCreateInstance(document.getElementById("confirmacion")).show();
  });
 }
});


// Puertas del saloon: desbloquean la cuenta atrás sin bloquear la navegación.
document.addEventListener("DOMContentLoaded",function(){
 const puertas=document.getElementById("openCountdown");
 const entrada=document.getElementById("saloonGate");
 const cuenta=document.getElementById("countdownContent");
 const cerrar=document.getElementById("closeCountdown");
 const numeros=document.getElementById("countdownNumbers");
 const mensaje=document.getElementById("countdownMessage");
 if(!puertas || !entrada || !cuenta) return;

 // Guardamos el desbloqueo durante la sesión para no repetir la animación al cambiar de página.
 function yaEstaAbierto(){
  try{return sessionStorage.getItem("hogueraCuentaAbierta")==="si";}catch(error){return window.name.indexOf("hogueraCuentaAbierta=si")!==-1;}
 }
 function guardarApertura(){
  try{sessionStorage.setItem("hogueraCuentaAbierta","si");}
  catch(error){if(window.name.indexOf("hogueraCuentaAbierta=si")===-1) window.name += "|hogueraCuentaAbierta=si";}
 }
 function mostrarCuenta(){entrada.classList.add("d-none");cuenta.classList.remove("d-none");}
 if(yaEstaAbierto()) mostrarCuenta();

 puertas.addEventListener("click",function(){
  if(puertas.classList.contains("is-opening")) return;
  puertas.classList.add("is-opening");
  guardarApertura();
  window.setTimeout(mostrarCuenta,850);
 });
 if(cerrar){cerrar.addEventListener("click",function(){cuenta.classList.add("d-none");entrada.classList.remove("d-none");puertas.classList.remove("is-opening");});}

 // La fiesta comienza el 31 de diciembre de 2026 a las 22:00, hora local.
 const fechaFiesta=new Date(2026,11,31,22,0,0).getTime();
 function actualizarCuenta(){
  const diferencia=fechaFiesta-Date.now();
  if(diferencia<=0){
   numeros.innerHTML='<div class="countdown-started">✦</div>';
   mensaje.textContent="¡La última hoguera ya está encendida!";
   return;
  }
  const dias=Math.floor(diferencia/86400000);
  const horas=Math.floor((diferencia%86400000)/3600000);
  const minutos=Math.floor((diferencia%3600000)/60000);
  const segundos=Math.floor((diferencia%60000)/1000);
  document.getElementById("daysLeft").textContent=String(dias).padStart(2,"0");
  document.getElementById("hoursLeft").textContent=String(horas).padStart(2,"0");
  document.getElementById("minutesLeft").textContent=String(minutos).padStart(2,"0");
  document.getElementById("secondsLeft").textContent=String(segundos).padStart(2,"0");
 }
 actualizarCuenta();
 window.setInterval(actualizarCuenta,1000);
});
