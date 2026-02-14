
// Solicita usuario, contraseña y rol (admin, editor, visitante)//

let usuario = "yeni";
let password = "1234";
let rol = "admin";


// ========== Validacion de credenciales ==========//

if (usuario === "yeni" && password === "1234" ) {
             console.log("✅ Credenciales correctas");

// =========== Logica anidada y multiples condiciones ======= //
// =========== Mostrar los permisos disponibles según el rol ======//             
             if (rol === "admin") {
                console.log ("Permisos: crear, editar, eliminar y ver");
             }
            else if (rol === "editor") {
                console.log ("Permisos: editar y publicar");
            }

            else {
                console.log ("Permisos: solo lectura");
            }
}

else{
    console.log("Usuario o Contraseña incorrectos");
}