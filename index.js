<!DOCTYPE html>
<html lang="ro">

    <%- include('../fragmente/head') %>

    <body id="sus">

        <%- include('../fragmente/header') %>

            <main>

        <section id="binevenit"> <!--TASK6-->
            <span class="icon-animat">♥</span>
            <h2>Bine ai venit în My Little World!</h2>
            <p>
        Descoperă un univers lifestyle dedicat pasiunilor mele:
        beauty, machiaj, carti, lectura și cafenele.
            </p>        
<figure> <!--TASK11-->
    <picture>
        <source media="(max-width: 600px)"
                srcset="Resurse/imagini/beauty-mic.jpg">

        <source media="(max-width: 1024px)"
                srcset="Resurse/imagini/beauty-mediu.jpg">

        <img src="Resurse/imagini/beauty-mare.jpg"
             alt="Produse de machiaj în nuanțe delicate de roz și crem"
             title="Beauty & Makeup"
             width="1200">
    </picture>
    <figcaption>
        Micile bucurii ale universului beauty.
    </figcaption>
</figure>
        </section>
       
        <section id="beauty">
            <h2>Beauty & Makeup</h2>
        <p>Descoperă trucuri de <b>machiaj</b>, tehnici de
        <b>beauty</b> și recomandări pentru îngrijirea pielii.</p>
             <blockquote> <!--TASK 9-->
        Frumusețea începe atunci când înveți să te simți bine în propria piele.
            </blockquote>
            <p>
    În lumea machiajului, tehnicile de <!--task 12-->
    <i>contouring</i> și <i>highlighting</i>
    sunt folosite pentru evidențierea trăsăturilor <em>feței</em>.
            </p>

<img src="Resurse/imagini/beauty-map.png"
     alt="Produse de beauty în nuanțe pastelate"
     usemap="#hartaBeauty"
     width="600"
     height="600">
<!--BONUS NR. 3 ETAPA I-->
    <map name="hartaBeauty" id="hartaBeauty">

    <!-- Produse de îngrijire – Beauty -->
    <area shape="poly"
          coords="152,72,440,144,432,296,216,272,128,200"
          href="#beauty"
          alt="Produse de îngrijire"
          title="Descoperă produsele Beauty">

    <!-- Machiaj – Beauty -->
    <area shape="poly"
          coords="28,272,416,328,416,588,28,588"
          href="#beauty"
          alt="Pensule,rujuri și produse de machiaj"
          title="Descoperă machiajul">

    <!-- Parfum și perie – Magazin -->
    <area shape="poly"
          coords="440,208,596,208,596,576,436,576,428,344"
          href="#magazin"
          alt="Parfum și perie de păr"
          title="Descoperă magazinul">
    </map>
            <p>
    Pentru mai multe informații despre produse de machiaj, vizitează
    <a href="https://www.maybelline.com/" target="_blank"> Maybelline</a>.
            </p>

        <div id="tehnici">
            <h3>Tehnici de machiaj</h3>
                <p>
            Învață tehnici simple de machiaj, de la pregătirea
            tenului până la realizarea unui machiaj de zi.
                 </p>
                 <!-- task 13.d Sa schimb imaginea!!!-->
             <a href="Resurse/imagini/beauty-mare.jpg">
                 <img src="Resurse/imagini/beauty-mic.jpg" alt="Produse de machiaj în nuanțe delicate" width= "200"> </a>
        </div>
        <div id="magazin">
            <h2>Magazin</h2>
                <p>Produse de beauty și accesorii alese cu grijă.</p>
                <p>Descarcă imaginea noastră de beauty: <!--TASK 13E-->
    <a href="Resurse/imagini/beauty-mare.jpg" download = "beauty_descarcata.jpg">Descarcă imaginea </a>
                </p>
                </div>
    </section>

        <section id="carti">
            <h2>Lumea cărților </h2>
           <i class="fa-solid fa-thumbs-up"></i>
                 <p>
        Lectura este o pasiune care ne oferă experiențe noi.
        Descoperă recomandări de <b>lectură</b> și cărți care merită citite.
                  </p>
                  <p>
    Așa cum spune o expresie cunoscută,
    <q>O carte este o fereastră către o altă lume.</q>
    Lectura ne oferă ocazia de a descoperi povești noi.
                 </p>
<!--ETAPA 1 BONUS 5-->
    <p>
    Descoperă cele mai populare cărți și cele mai apreciate
    <ruby>
        bestseller
        <rp>(</rp>
        <rt>best-selăr</rt>
        <rp>)</rp>
    </ruby>
    ale momentului!
    </p>

            <dl>
              <dt>Romance</dt>
                 <dd>Povești de dragoste și emoții intense.</dd>
             <dt>Fantasy</dt>
                <dd>Lumi imaginare, magie și aventuri.</dd>
             <dt>Thriller</dt>
                <dd>Povești pline de mister și suspans.</dd>
            </dl>
            <p>
    Pentru a descoperi mai multe despre genurile literare, poți consulta:
    <a href="https://en.wikipedia.org/wiki/Literature#Genres">
        https://en.wikipedia.org/wiki/Literature<wbr>#Genres <!--TASK 13.A.b-->
    </a>
            </p>
        </section>

        <section id="calendar"> 
           <i class="fa-solid fa-bookmark" style="color: rgb(177, 151, 252);"></i>
            <h2>Evenimente și experiențe</h2>
                <p>
        Descoperă evenimentele organizate de My Little World,
        dedicate frumuseții, lecturii și timpului liber.
                </p>
             <ul>
                <li>
                    <time datetime="2027-01-15T12:00">
                15 ianuarie 2027, ora 12:00
                     </time>
                <b>Atelier de machiaj</b>
                    <p>
                 Participă la un atelier în care vei descoperi
                tehnici simple de machiaj și trucuri de frumusețe.
                    </p>
                </li>
                <li>
                     <time datetime="2027-01-20T17:00"> <!--TASK10-->
                20 ianuarie 2027, ora 17:00
                    </time>
                 <b>Clubul iubitorilor de lectură</b>
                    <p>
                Ne întâlnim pentru a discuta despre cărți,
                personaje și poveștile preferate.
                    </p>
                </li>
                <li>
                     <time datetime="2027-01-25T16:30">
                25 ianuarie 2027, ora 16:30
                    </time>
                 <b>O după-amiază la cafenea</b>
                    <p>
                Descoperim o cafenea primitoare și petrecem
                timp împreună într-o atmosferă relaxantă.
                     </p>
                 </li>
          </ul>
          <div class="tabel-container">
          <table>
    <caption>Calendarul evenimentelor My Little World – Ianuarie 2027</caption>
<!--TASK15-->
    <thead>
        <tr>
            <th>Eveniment</th>
            <th>Data</th>
            <th>Ora</th>
            <th>Locația</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <td>Atelier de machiaj</td>
            <td>15 ianuarie 2027</td>
            <td>12:00</td>
            <td>Beauty Studio</td>
        </tr>

        <tr>
            <td>Clubul iubitorilor de lectură</td>
            <td>20 ianuarie 2027</td>
            <td>17:00</td>
            <td>Book Café</td>
        </tr>

        <tr>
            <td>O după-amiază la cafenea</td>
            <td>25 ianuarie 2027</td>
            <td>16:30</td>
            <td>Café Central</td>
        </tr>

        <tr>
            <td>Workshop Beauty</td>
            <td>28 ianuarie 2027</td>
            <td>14:00</td>
            <td>Beauty Studio</td>
        </tr>

        <tr>
            <td colspan="4">Participarea la evenimente se face pe bază de înscriere.</td>
        </tr>
    </tbody>

    <tfoot>
        <tr>
            <th colspan="3">Număr total de evenimente</th>
            <td>4</td>
        </tr>
    </tfoot>
</table>
</div>
</section> 

<section id="anunturi">
    <h2>Statistici&Anunturi My Little World</h2>

    <h3>Participanți confirmați la evenimente</h3>
<!--TASK17-->
    <p>
        Numărul participanților confirmați:
        <meter min="0"
               max="100"
               low="30"
               high="70"
               optimum="80"
               value="15">
            15 din 100
        </meter>
        15 / 100
    </p>

    <h3>Evaluarea produselor Beauty</h3>

    <p>
        Nota medie acordată produselor:
        <meter min="1"
               max="10"
               low="3"
               high="7"
               optimum="10"
               value="9">
            9 din 10
        </meter>
        9 / 10
    </p>

</section>

<section id="video">
    <h2>Video recomandate</h2>
            <div class="video-container">
                <div class="video-taburi">
        <a href="https://www.youtube.com/embed/nf8ySuesAPg?si=028Uv0jdkjizpmQC"
           target="videoYoutube">
            Tutorial de machiaj
        </a>

        <a href="https://www.youtube.com/embed/Efb7dn708-M?si=nCHTdU_cfnRI5B0D"
           target="videoYoutube">
            Inspirație lifestyle
        </a>

        <a href="https://www.youtube.com/embed/pZ7WLQbLDn8?si=DD0F5P_Ubfoa6F41"
           target="videoYoutube">
            Video preferat
        </a>
            </div>
            <!--TASK14-->
            <iframe 
        name="videoYoutube"
        width="560"
        height="315"
        src="https://www.youtube.com/embed/pZ7WLQbLDn8?si=DD0F5P_Ubfoa6F41"
        title="Video recomandat My Little World"
        allowfullscreen>
            </iframe>
            </div>
</section>
<!--PLACEHOLDER pt cerinta 2 etapa 2 CSS-->

<section id="utilizatori">
    <h2>Utilizatori online</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
</section>

<section id="server">
    <h2>Date despre site și server</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    <!--TASK16-->
    <div id="intrebari">
    <h2>Întrebări frecvente</h2>

    <details>
        <summary>Ce pot descoperi pe My Little World?</summary>
        <p>
            Pe site găsești articole despre beauty, machiaj,
            cărți, lectură și locuri frumoase de vizitat.
        </p>
    </details>

    <details>
        <summary>Unde pot găsi recomandări de machiaj?</summary>
        <p>
            În secțiunea Beauty & Makeup găsești sfaturi,
            tehnici de machiaj și recomandări de produse.
        </p>
    </details>

    <details>
        <summary>Pot participa la evenimentele organizate?</summary>
        <p>
            Da! Poți consulta calendarul evenimentelor
            și te poți înscrie la activitățile care te interesează.
        </p>
    </details>

    <details>
        <summary>Ce genuri de cărți sunt recomandate?</summary>
        <p>
            Găsești recomandări din categorii precum
            Romance, Fantasy și Thriller.
        </p>
    </details>
</div>
</section>

    </main>

        <%- include('../fragmente/footer') %>

    </body>
</html>