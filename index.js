
const express = require('express');
const path = require('path');
const fs = require('fs');
const obGlobal = {
    obErori: null
};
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
        infoEroare = obGlobal.obErori.info_erori.find(
            e => e.identificator === 404
        );
    } else {
        infoEroare = obGlobal.obErori.eroare_default;
    }

    if (infoEroare.status) {
        res.status(infoEroare.identificator);
    }

    const imagineUrl = '/' + path.relative(
        __dirname,
        infoEroare.imagine
    ).split(path.sep).join('/');

    res.render('pagini/eroare', {
        titlu: infoEroare.titlu,
        text: infoEroare.text,
        imagine: imagineUrl
    });

} else {
    res.send(rezultatRandare);
}

    });
});


initErori();

// Pornirea serverului
app.listen(PORT, () => {
    console.log(`Serverul a pornit pe portul ${PORT}`);
    console.log(`Directorul proiectului: ${__dirname}`);
    console.log(`Fisierul curent: ${__filename}`);
    console.log(`Directorul de lucru: ${process.cwd()}`);
});
