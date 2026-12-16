
const express = require('express');
const path = require('path');
const fs = require('fs');
// Crearea folderelor necesare proiectului
const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];

vect_foldere.forEach(folder => {

    const caleFolder = path.join(__dirname, folder);

    if (!fs.existsSync(caleFolder)) {
        fs.mkdirSync(caleFolder);
        console.log(`Folderul ${folder} a fost creat.`);
    } else {
        console.log(`Folderul ${folder} există deja.`);
    }

});
const obGlobal = {
    obErori: null
};

// Inițializarea informațiilor despre erori
function initErori() {

    obGlobal.obErori = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, 'erori.json'),
            'utf8'
        )
    );

    const caleBaza = path.join(
        __dirname,
        obGlobal.obErori.cale_baza
    );

    // Imaginea pentru eroarea implicită
    obGlobal.obErori.eroare_default.imagine = path.join(
        caleBaza,
        obGlobal.obErori.eroare_default.imagine
    );

    // Imaginile pentru erorile definite
    obGlobal.obErori.info_erori.forEach(eroare => {
        eroare.imagine = path.join(caleBaza, eroare.imagine);
    });
}


// Afișarea paginilor de eroare
function afisareEroare(res, identificator, titlu, text, imagine) {

    let infoEroare;

    if (identificator != null) {
        infoEroare = obGlobal.obErori.info_erori.find(
            e => e.identificator === identificator
        );
    }

    if (!infoEroare) {
        infoEroare = obGlobal.obErori.eroare_default;
    }

    const titluFinal = titlu ?? infoEroare.titlu;
    const textFinal = text ?? infoEroare.text;
    const imagineFinal = imagine ?? infoEroare.imagine;

    if (infoEroare.status) {
        res.status(infoEroare.identificator);
    }

    const imagineUrl = path.isAbsolute(imagineFinal)
        ? '/' + path.relative(__dirname, imagineFinal).split(path.sep).join('/')
        : imagineFinal;

    res.render('pagini/eroare', {
        titlu: titluFinal,
        text: textFinal,
        imagine: imagineUrl
    });
}


const app = express();
const PORT = 8080;

// Configurare EJS
app.set('view engine', 'ejs');
// Blocarea accesării directe a fișierelor EJS
app.use((req, res, next) => {

    if (path.extname(req.path).toLowerCase() === '.ejs') {
        afisareEroare(res, 400);
    } else {
        next();
    }

});

// Verificarea folderului Resurse
const caleResurse = path.join(__dirname, 'Resurse');

console.log('Folderul Resurse:', caleResurse);

console.log(
    'Imaginea există:',
    fs.existsSync(
        path.join(caleResurse, 'imagini', 'beauty-mare.jpg')
    )
);


// Verificarea accesului la directoarele din Resurse
app.use('/Resurse', (req, res, next) => {

    const caleSolicitata = path.resolve(
        caleResurse,
        '.' + req.path
    );

    // Verificăm dacă solicitarea rămâne în folderul Resurse
    if (
        caleSolicitata !== caleResurse &&
        !caleSolicitata.startsWith(caleResurse + path.sep)
    ) {
        return next();
    }

    fs.stat(caleSolicitata, (eroare, statistici) => {

        if (!eroare && statistici.isDirectory()) {
            afisareEroare(res, 403);
        } else {
            next();
        }

    });

});


// Servirea fișierelor statice
app.use('/Resurse', express.static(caleResurse));


// Pagina principală
app.get(['/', '/index', '/home'], (req, res) => {

    res.render('pagini/index', {
        ip: req.ip
    });

});
//favicon
app.get('/favicon.ico', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'Resurse', 'ico', 'favicon', 'favicon.ico')
    );
});

// Rută generică pentru celelalte pagini
app.get('/*splat', (req, res) => {

    const pagina = req.params.splat.join('/');

    res.render(`pagini/${pagina}`, function(eroare, rezultatRandare) {

        if (eroare) {

            if (eroare.message.startsWith('Failed to lookup view')) {
                afisareEroare(res, 404);
            } else {
                afisareEroare(res);
            }

        } else {
            res.send(rezultatRandare);
        }

    });

});


// Inițializarea erorilor
initErori();


// Pornirea serverului
app.listen(PORT, () => {

    console.log(`Serverul a pornit pe portul ${PORT}`);
    console.log(`Directorul proiectului: ${__dirname}`);
    console.log(`Fisierul curent: ${__filename}`);
    console.log(`Directorul de lucru: ${process.cwd()}`);

});

