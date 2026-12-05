const factura = [];
const total_carrito = document.getElementById('total')
const carrito = document.getElementById('lista-carrito');
function agregarProducto(name,price,img){
    const nuevoproducto = {nombre: name, precio: price, link: img, cantidad: 1}
    if(factura.some(e => e.nombre.toLowerCase() == nuevoproducto.nombre.toLowerCase())){
        const i = factura.findIndex(e => e.nombre == nuevoproducto.nombre)
        console.log(i)
        factura[i].cantidad++
        console.log(factura[i].cantidad);
    }else{
    factura.push(nuevoproducto);
    }
    renderfactura();
    calculartotal();
    notificacion("Producto agregado al carrito", "Se ha agregado exitisamente " + name + " al carrito.", false)
}

function notificacion(titulo,mensage,error){
    const box = document.getElementById('msg-box');
    const new_msg = document.createElement("div");
    new_msg.classList.add("msg-base")
    box.appendChild(new_msg)

    void new_msg.offsetWidth;
    if(error){
        new_msg.classList.add("msg-error");
    }else{
        new_msg.classList.add("msg");
    }
    new_msg.innerHTML = `<h2>${titulo}</h2>
    <p>${mensage}</p>`;

    setTimeout(() => {
  new_msg.remove()
}, 2000);
}



function renderfactura(){
    carrito.innerHTML = ``
    let i=-1;
    factura.forEach(e =>{
        i++
        const producto = `<li class='producto-factura'>
        <div><img src="https://${e.link}" alt="imagen"></div>
        <div class='bill-name'><label>nombre</label></br><h3>${e.nombre}</h3></div>
        <div class='bill-price'><label>precio</label></br><h3>${e.precio}</h3></div>
        <div class='bill-amount'><label>Cantidad</label></br><input id='${i}' type='number' width = "5vw" min = 1 value = ${e.cantidad}></div>
        <div><button class='borrar' onclick="borrarproducto(${i})">borrar</button></div>
        </li>`;
        carrito.insertAdjacentHTML("beforeend", producto)
        console.log(e.index)
    })
    console.table(factura);
}
carrito.addEventListener("input", (evento) => {
    factura[evento.target.id].cantidad = evento.target.value
    console.log(factura)
    console.log(evento.target.id)
    calculartotal()
})

function calculartotal(){
    console.log("calaculo iniciado")
    let total = 0;
    factura.forEach(e =>{
            total += (e.precio * e.cantidad)
         
    })
    total_carrito.innerText = total.toString()
    console.log("calculo finalizado")
    return total
}


function borrarproducto(i){
    notificacion("Producto eliminado del carrito", "Se ha eliminado " + factura[i].nombre + "del carrito.", true)
    factura.splice(i,1)
    console.log(i)
    renderfactura()
    calculartotal()
}

async function cancelarCompra(x){
    if(x){
        if(await confirm("seguro que dease canselar la compra y borrar todos los productos del carrito")){
            factura.splice(0,factura.length)
            renderfactura()
            calculartotal()
            notificacion("Compra cancelada", "Se han eliminado todos los productos del carrito.", true)
            return
        }
    }else{
        factura.splice(0,factura.length)
        renderfactura()
        calculartotal()
    }
}

function simularPago(){
    if(factura.length == 0){
        window.alert("Debe seleccionar algun producto")
        return
    }
    const ventana = document.getElementById('ventana')
    const prfac = document.getElementById('factura')
    const contenedor = document.createElement('ol')
    const total = document.getElementById('pagar')
    contenedor.id = 'contenedor'
    prfac.appendChild(contenedor)
    ventana.style.display='block'
    factura.forEach(e => {
        const cont_fact = document.getElementById('contenedor')
        const producto = `<li>
        <div>
        <label>nombre</label>
        <br>
        <h4>${e.nombre}</h4>
        </div>
        <div>
        <label>precio unit</label>
        <br>
        <h4>${e.precio}</h4>
        </div>
        <div>
        <label>cantidad</label>
        <br>
        <h4>${e.cantidad}</h4>
        </div>
        <div>
        <label>total</label>
        <br>
        <h4>${e.cantidad * e.precio}</h4>
        </div>
        </li>`
        cont_fact.insertAdjacentHTML('beforeend', producto)
    })
    total.innerText = "Total a pagar: " + calculartotal()
}

function cancelar(x){
    const ventana = document.getElementById('ventana')
    const prfac = document.getElementById('factura')
    prfac.innerHTML = ``
    ventana.style.display='none'
    if(x){
        notificacion("Pago Cancelado", "Se ha cancelado la compra en proceso.", true)
    }
}

function confirmar(){
    const usuario = document.getElementById('nombre_cliente').value
    if(!usuario){
        window.alert("por favor ingrese su nombre")
        return
    }
    let total = 0;
    factura.forEach(e =>{
        total += e.cantidad
    });
    window.alert(usuario + ", usted ha confirmado su compra");
    cancelar()
    cancelarCompra()
    notificacion("Compra exitosa", "Su compra de " + total + " productos ha sido efectuada de forma exitosa.");
}