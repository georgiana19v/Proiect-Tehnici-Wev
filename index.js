
const express = require('express');
const path = require('path');
const fs = require('fs');
const erori = require('./erori.json');
const caleImaginiErori = erori.cale_baza;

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

// Pagina principală
app.get(['/', '/index', '/home'], (req, res) => {
    res.render('pagini/index');
});


// Rută generică pentru celelalte pagini
//app.get('/*splat', (req, res) => {
   // const pagina = req.params.splat.join('/');

    //res.render(`pagini/${pagina}`);
//});
// Rută generică pentru celelalte pagini
app.get('/*splat', (req, res) => {
    const pagina = req.params.splat.join('/');

    res.render(`pagini/${pagina}`, function(eroare, rezultatRandare) {

        if (eroare) {
            let infoEroare;

            if (eroare.message.startsWith('Failed to lookup view')) {
                infoEroare = erori.info_erori.find(
                    e => e.identificator === 404
                );
            } else {
                infoEroare = erori.eroare_default;
            }

            if (infoEroare.status) {
                res.status(infoEroare.identificator);
            }

            res.render('pagini/eroare', {
                titlu: infoEroare.titlu,
                text: infoEroare.text,
                imagine: caleImaginiErori + infoEroare.imagine
            });

        } else {
            res.send(rezultatRandare);
        }

    });
});
// Pornirea serverului
app.listen(PORT, () => {
    console.log(`Serverul a pornit pe portul ${PORT}`);
    console.log(`Directorul proiectului: ${__dirname}`);
    console.log(`Fisierul curent: ${__filename}`);
    console.log(`Directorul de lucru: ${process.cwd()}`);
});
