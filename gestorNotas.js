const fs = require('fs');
const archivoJSON = 'notas.json';

// Lee el archivo y lo convierte en un arreglo
const cargarNotas = () => {
    try {
        const dataBuffer = fs.readFileSync(archivoJSON);
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        return [];
    }
};

// Convierte el arreglo a JSON y lo guarda
const guardarNotas = (notas) => {
    const dataJSON = JSON.stringify(notas, null, 2);
    fs.writeFileSync(archivoJSON, dataJSON);
};

// 1. Crear una nueva nota
const agregarNota = (titulo, contenido) => {
    const notas = cargarNotas();
    const notaDuplicada = notas.find((nota) => nota.titulo === titulo);

    if (!notaDuplicada) {
        notas.push({ titulo: titulo, contenido: contenido });
        guardarNotas(notas);
        console.log('✅ ¡Nota agregada con éxito!');
    } else {
        console.log('⚠️  Error: Ya existe una nota con ese título.');
    }
};