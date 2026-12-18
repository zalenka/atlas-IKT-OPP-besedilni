# atlasIKT za OPP

Atlas učne snovi predmeta **IKT v izobraževanju oseb s posebnimi potrebami** (UL PEF, 2. letnik specialne in rehabilitacijske pedagogike). Pojmi iz predavanj P01–P10 so urejeni kot zemljevid: predavanje › skupina › pojem.

- 246 pojmov z opredelitvijo, razlago, primerom iz predavanj, pogosto pastjo, povezavami in virom
- 14 pojmov s poskusom (▶), na primer izračun kontrasta, pot pregledovanja, temperatura pri izbiri žetona
- 8 učnih poti s kvizom na koncu, kviz pojmov, kazalo s kraticami, iskanje brez obveznih šumnikov
- izmišljeni učni primeri (Luka, Ana, Tim, Nika …) s povezavami na pojme
- povezave na celotne razširjene vodiče v mapi `gradiva/`

Atlas je statična stran brez zunanjih knjižnic, pisav, piškotkov in analitike. Napredek in nastavitve prikaza ostanejo v brskalniku uporabnika.

## Objava na GitHub Pages

1. Na GitHubu ustvarite nov repozitorij, npr. `atlas-ikt-opp` (javen, če naj ga študenti odprejo brez prijave).
2. Naložite celotno vsebino te mape (gumb *Add file › Upload files* ali `git push`). Datoteka `.nojekyll` naj ostane v korenu.
3. V repozitoriju odprite *Settings › Pages*. Pod *Build and deployment* izberite *Deploy from a branch*, veja `main`, mapa `/ (root)`, in shranite.
4. Po minuti ali dveh je atlas dostopen na `https://<uporabniško-ime>.github.io/atlas-ikt-opp/`.

Povezave na posamezne pojme lahko delite naprej, npr. `…/atlas-ikt-opp/#/pojem/kontrast-besedila` ali `…/#/poglavje/p06`.

## Ena datoteka za Moodle

`atlasIKT-za-OPP.html` vsebuje celoten atlas v eni datoteki in deluje tudi brez strežnika. V Moodle jo dodajte kot datoteko (ne lepite kode v urejevalnik, ker lahko odstrani skripte). Povezave na razširjene vodiče delujejo, kadar je datoteka v isti mapi kot mapa `gradiva/`.

Po vsaki spremembi podatkov datoteko ponovno ustvarite:

```
python3 orodja/zdruzi.py
```

## Zgradba

```
index.html            ogrodje strani
assets/atlas.css      oblikovanje, teme (svetla, temna, visok kontrast)
assets/atlas.js       zemljevid, pojmi, poti, kviz, kazalo, iskanje, nastavitve
assets/poskusi.js     poskusi (▶)
data/poglavja.js      predavanja, skupine, cilji, povezave na gradiva
data/p01.js … p10.js  pojmi posameznega predavanja
data/poti.js          učne poti, učni primeri in besedilo strani O atlasu
gradiva/              razširjeni vodiči, vaje in aplikacije predavanj
orodja/preveri.js     preverjanje podatkov
orodja/zdruzi.py      izdelava ene datoteke
```

## Urejanje vsebine

Vsak pojem je zapis v datoteki `data/pNN.js`:

```js
{
  id: 'kontrast-besedila',        // enolična oznaka, uporabljena v povezavah
  p: 'p06', s: 'E',               // predavanje in skupina iz data/poglavja.js
  t: 'Kontrast besedila',         // ime pojma
  aka: ['1.4.3', '1.4.6'],        // kratice in sopomenke (iskanje, kazalo)
  d: 'Kratka opredelitev …',      // uporabi se tudi v kvizu
  r: ['Razlaga, 1. odstavek', '2. odstavek'],
  pr: 'Primer iz predavanja',
  past: 'Pogosta napačna predstava',
  rel: ['netekstovni-kontrast'],  // povezani pojmi (povratne povezave nastanejo same)
  vir: 'P06, poglavje 5',
  lit: [{ t: 'Naslov vira', u: 'https://…' }],
  poskus: 'kontrast',             // neobvezno: poskus iz assets/poskusi.js
  globlje: true                   // neobvezno: oznaka poglobitev
}
```

V besedilu lahko uporabite `**krepko**`, `*ležeče*` in povezavo na drug pojem `[besedilo](#/pojem/id)`. Koda pojma (npr. P06-E1) se določi samodejno po vrstnem redu v skupini.

Pred objavo preverite podatke (potrebujete Node.js):

```
node orodja/preveri.js
```

Skripta javi podvojene oznake, manjkajoča polja ter povezave na neobstoječe pojme.

## Dostopnost

Atlas sledi WCAG 2.2 AA: upravljanje s tipkovnico, viden fokus, pomenski naslovi in orientacijske točke, premik fokusa ob menjavi strani, besedilne oznake poleg barv, preoblikovanje do 320 CSS px, podpora sistemskemu zmanjšanju gibanja in vsiljenim barvam. Uporabnik lahko v *Prilagodi prikaz* poveča besedilo do 200 %, izbere temne ali visokokontrastne barve, večje razmike in brezserifno pisavo. Samodejni pregled z axe-core ne javi kršitev; edina izjema je vzorec v poskusu kontrasta, ki namenoma prikazuje premalo kontrastno kombinacijo. Samodejni pregled ni nadomestilo za preizkus z bralnikom zaslona in uporabniki.

## Licenca

Vsebina atlasa: CC BY-NC-SA 4.0. Programska koda (`assets/`, `orodja/`): MIT. Za gradiva v mapi `gradiva/` veljajo licence, navedene v njih. Podrobnosti v [LICENSE.md](LICENSE.md).

Predavanja in razširjeni vodiči: doc. dr. Alenka Žerovnik, UL PEF.
