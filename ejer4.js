//===============================
  // Clasificación de productos
// =================================

let nombre = "Laptop";
let precio = 1800;
let categoria = "tecnología";

let impuesto = 0;
let clasificacion ="";

  // ===== Aplicar impuestos ======

if (categoria === "tecnología"){
     impuesto = 0.18;
}
 else if (categoria === "alimentos")
 {
      impuesto = 0.5;
 }
 else if (categoria === "ropa"){
      impuesto = 0.12;
   }
   else{
    console.log("Categoría no valida");
   }

   // ======== Clasificacion segun precio =====

   if (precio > 2000){
       clasificacion = "Lujo";
   }
   else if (precio > 800){
         clasificacion ="Estándar";
   }
   else{
         clasificacion ="Básico";
   }

   // =========== Calculo final ==============//

   let total = precio + (precio*impuesto);

   // ==============RESULTADOS==============//

   console.log("Producto:", nombre);
   console.log("Categoria:", categoria);
   console.log("Precio:", precio);
   console.log("Impuesto:", impuesto * 100 + "%");
   console.log("Clasificacion:", clasificacion);
   console.log("Precio final:", total);