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

// 2. Leer todas las notas
const listarNotas = () => {
    const notas = cargarNotas();
    
    if (notas.length === 0) {
        console.log('📂 No tienes notas guardadas.');
        return;
    }

    console.log('--- Tus Notas Personales ---');
    notas.forEach((nota, index) => {
        console.log(`${index + 1}. ${nota.titulo}`);
        console.log(`   ${nota.contenido}\n`);
    });
};

// 3. Eliminar una nota
const eliminarNota = (titulo) => {
    const notas = cargarNotas();
    const notasRestantes = notas.filter((nota) => nota.titulo !== titulo);

    if (notas.length > notasRestantes.length) {
        guardarNotas(notasRestantes);
        console.log(`🗑️  ¡La nota "${titulo}" fue eliminada!`);
    } else {
        console.log('⚠️  No se encontró ninguna nota con ese título.');
    }
};

// --- Lógica de la Terminal ---
const comando = process.argv[2];
const titulo = process.argv[3];
const contenido = process.argv[4];

if (comando === 'agregar') {
    agregarNota(titulo, contenido);
} else if (comando === 'listar') {
    listarNotas();
} else if (comando === 'eliminar') {
    eliminarNota(titulo);
} else {
    console.log('Comando no reconocido. Usa: agregar, listar o eliminar.');
}