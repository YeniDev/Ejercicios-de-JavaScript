
//================================
   //Solicitar año de nacimiento
// ================================

let aniodeNacimiento = 1994;


//=====Verificar si el año es bisiesto====//


if ((aniodeNacimiento % 4 === 0 && aniodeNacimiento % 100 !==0) || (aniodeNacimiento % 4 === 0)) 
    {
       console.log ("El año de nacimiento es bisiesto");
} else {

    console.log("El año de nacimiento No es bisiesto");

}

// ===============================
// CALCULAR EDAD
// ===============================

let anioActual = 2026;
let edad = anioActual- aniodeNacimiento;

console.log ("Edad:", edad)

// ===============================
// VALIDAR MAYORÍA DE EDAD
// ===============================

if (edad >=18){
    console.log("Es mayor de edad ✅");

} else {
    console.log ("Es menor de edad ❌");
}
