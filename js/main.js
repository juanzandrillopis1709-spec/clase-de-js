

let nombre = prompt ("ingresa tu nombre");

let apellido = prompt("ingresa tu apellido");

let nombrecompleto = nombre + " " + apellido;
alert(nombrecompleto);





let  nacimiento= parseInt(prompt("Ingresar año de nacimiento"));
console.log(typeof nacimiento);
alert(nacimiento);
let añoactual = parseInt(prompt("Ingresar el año actual"));
console.log(typeof añoactual);
alert(añoactual);

let edadactual = añoactual - nacimiento;
alert("tenes" + " " +edadactual);

let eligioCafe = false

do{
 cafes = Number(prompt("1) latte. 2) Capuccino. 3) Iced Latte. 4) salir"));

switch (cafes) {
    case 1:
       alert("latte: $3500");
       eligioCafe = true;
        break;
    case 2:
       alert("capuccino: $4000");
       eligioCafe = true;
        break;
    case 3: 
    alert("iced latte: $5000");
    eligioCafe = true;
    break;
    case 4:
        alert("Gracias por tu visita")
        break;
    default:
        alert("estamos en proceso de agregar mas opciones")
}
} while (cafes !== 4 && !eligioCafe)

    
    if (eligioCafe) {
let cantidad = Number(prompt("Cuantos queres?"))
if (cantidad <= 1){
    alert ("cuantos te querias llevar?");
} else if (cantidad >= 3) {
 alert("Gracias, tenes un descuento del 15%");
} else{
    alert("Gracias por tu compra");
}
}

    