
/* Este codigo sirve para darle la funcion al boton que te lleve al inico de la página (para que suba en scroll hasta el TOP 0) */


let btnIrArriba = document.getElementById('btnIrArriba');

btnIrArriba.onclick =function(){
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}



/* la gracia de trabajar con .document es para seleccionar varios parrafos o varias secciones al mismo tiempo. */
/* estos si se usan bastante */

/*

document.getElementById ('btnIrArriba')

document.querySelector ('.droptown-menu')

document.querySelectorAll('.droptown-item')

*/

/* estos no se usan tanto */

/*

document.getElementsByClassName

document.getElementsByName
document.getElementsByTagNameNS


let allParrafos = document.querySelectorAll 

*/