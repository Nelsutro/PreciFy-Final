import app from "./app.js";
import { conectarDB } from "./db.js";
//Uso del módulo de conexión a la base de datos
conectarDB();

//Correr el backend en el puerto 4000
app.listen(4000);
console.log("Servidor en el puerto", 4000);
