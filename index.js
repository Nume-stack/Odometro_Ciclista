const readline = require('node:readline/promises'); 
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });


async function main() {
    const km = await rl.question('Ingrese la cantidad de kilometros recorridos: ');
    const minutos = await rl.question('Ingrese la cantidad de minutos que demoro en hacer el recorrido: ');
    const km_a_m = 0.621371;
    let km_h = km / (minutos/60);

    console.log(`Recorrido: ${km} km (${Math.round((km * km_a_m) * 100) / 100} mi) | Duración: ${Math.floor(minutos/60)} h ${minutos % 60} min | Velocidad: ${km_h} km/h.`);

    rl.close();
}




main();