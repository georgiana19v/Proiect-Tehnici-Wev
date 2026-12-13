
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 8080;

// Configurare EJS
app.set('view engine', 'ejs');

// Verificarea folderului Resurse
const caleResurse = path.join(__dirname, 'Resurse');

console.log('Folderul Resurse:', caleResurse);

console.log(
    'Imaginea există:',
    fs.existsSync(
        path.join(caleResurse, 'imagini', 'beauty-mare.jpg')
    )
);

// Servirea fișierelor statice
app.use('/Resurse', express.static(caleResurse));

// Pagina principală (temporar)
app.get('/', (req, res) => {
    res.send('Bine ai venit pe My Little World!');
});

// Pornirea serverului
app.listen(PORT, () => {
    console.log(`Serverul a pornit pe portul ${PORT}`);
    console.log(`Directorul proiectului: ${__dirname}`);
    console.log(`Fisierul curent: ${__filename}`);
    console.log(`Directorul de lucru: ${process.cwd()}`);
});
