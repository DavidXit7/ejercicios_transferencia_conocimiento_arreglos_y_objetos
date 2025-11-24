const portatil = {
    marca : "asus",
    almacenamiento : 512,
    ram : 16,
    region : "global",
    tarjeta_grafica : "rtx 3050"
}

for (let [clave, valor] of Object.entries(portatil)){
    console.log(`La clave es ${clave} y su valor es ${valor}`); 
} 