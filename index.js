const express = require ('express');
const path = require ('path');

const app = express();
const PORT = 8080;
app.set ('view engine','ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'views')));

app.listen(PORT,() => {
    console.log(`Serverul a pornit pe portul ${PORT}`);
    console.log(`Directorul proiectului: ${__dirname}`);
    console.log(`Fisierul curent: ${__filename}`);
    console.log(`Directorul de lucru: ${process.cwd()}`);
});