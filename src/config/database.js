const fs = require('fs');
const path = require('path');

const dbPath = path.resolve(__dirname, '../../database.json');

// Inicializar el archivo JSON si no existe
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
    console.log("Archivo JSON de base de datos creado.");
}

const db = {
    // Leer todos los registros
    getAll: () => {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    },
    // Insertar un nuevo registro
    insert: (record) => {
        const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
        const newRecord = { id: data.length + 1, ...record };
        data.push(newRecord);
        fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
        return newRecord.id;
    }
};

module.exports = db;
