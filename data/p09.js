/* P09 · Podporna tehnologija */
window.ATLAS.pojmi.push(
{
  id: 'podporna-tehnologija', p: 'p09', s: 'A', t: 'Podporna tehnologija', aka: ['PT', 'Assistive technology'],
  d: 'Pripomočki, sistemi in storitve, ki osebi omogočajo ali olajšajo delovanje in sodelovanje; poleg naprave potrebujemo nastavitve, učenje uporabe, vzdrževanje in pomoč.',
  r: [
    'Isti telefon ima lahko pri eni nalogi običajno, pri drugi pa podporno vlogo. Sam nakup naprave ni celotna podpora. Podpora sledi človeku in dejavnosti, ne zgolj napravi.',
    'V Sloveniji odločba o usmeritvi po ZUOPP-1 vsebuje tudi prilagoditve prostora in opreme ter uporabo prilagojene in pomožne izobraževalne tehnologije.'
  ],
  pr: 'Pri poskusu »Kaj se raztopi v vodi?« učenec prebere ali posluša navodilo, opravi korak, zabeleži opažanje in ga pojasni skupini. Najprej določimo, pri katerem dejanju nastane ovira.',
  past: 'Podporo enačiti z nakupom ali s fizično predajo naprave.',
  rel: ['veriga-dostopa', 'individualna-podpora', 'sett', 'zuopp'],
  vir: 'P09, del 01; Študijska literatura L1',
  lit: [{ t: 'WHO (2024): Assistive technology', u: 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology' }]
},
{
  id: 'veriga-dostopa', p: 'p09', s: 'A', t: 'Veriga dostopa',
  d: 'Pot od uporabnikovega dejanja do rezultata, razdeljena na člene: vnos, povezava, program, vsebina in izhod; oviro iščemo v posameznem členu.',
  r: [
    'Če naprava slovenščine ne podpira, je to ugotovitev v členu program. Če je besedilo v PDF samo slika, je ovira v vsebini, ne v bralniku. Takšna razčlenitev nadaljuje detektiva digitalne poti iz P02.'
  ],
  pr: 'Postaja TTS: telefon prebere »Pri 25 °C voda izhlapi hitreje, npr. na polici.« Kako izgovori »°C« in »npr.«? Če bere privzeti angleški glas, je ovira v členu program (jezik glasu).',
  past: 'Vsako oviro pripisati napravi ali učencu.',
  rel: ['detektiv-poti', 'vloga-naprave', 'podporna-tehnologija'],
  vir: 'P09, del 01; postaje v simulatorju'
},
{
  id: 'vhodna-naprava-dogodek', p: 'p09', s: 'B', t: 'Vhodna naprava in dogodek', aka: ['HID', 'Pritisk in spust'],
  d: 'Vhodna naprava (npr. stikalo, ki ga računalnik vidi kot tipkovnico ali miško) posreduje dogodke; vsak pritisk sproži dva dogodka, pritisk in spust, vsak s svojim časom.',
  r: [
    'Program po nastavitvah odloči, ali pritisk šteje. Samodejna ponovitev tipke pri držanju ni nov namerni pritisk.',
    'V razredu so pogoste tri vhodne naprave: stikalo, sledilnik pogleda in tipkovnica z velikimi tipkami.'
  ],
  pr: 'Stikalo, povezano kot tipkovnica, pošlje preslednico; aplikacija jo razume kot »izberi«.',
  past: 'Dogodek enačiti z uporabnikovo namero.',
  rel: ['namera-dogodek-odziv', 'nastavitve-stikala', 'dogodek-stanje-pravilo'],
  vir: 'P09, del 01 »Od pritiska do ukaza«; simulator, zavihek 1'
},
{
  id: 'nastavitve-stikala', p: 'p09', s: 'B', t: 'Prezri ponovitev in trajanje pritiska', poskus: 'ponovitev',
  aka: ['Ignore Repeat', 'Prezri ponovitev', 'Trajanje pritiska'],
  d: 'Nastavitvi, s katerima program filtrira dogodke: prezri ponovitev ne šteje pritiska, ki pride prehitro za sprejetim; trajanje pritiska ne šteje prekratkega pritiska.',
  r: [
    'Ni enega časovnega praga, ustreznega za vse. Smisel preizkusa je ugotoviti, ali nastavitev podpira namerno izbiro in še omogoča ponovitev, kadar jo uporabnik želi. V kratkem preizkusu spreminjamo eno nastavitev, drugo ohranimo.'
  ],
  pr: 'Luka namerava izbrati en simbol, dnevnik pa pokaže dva pritiska v 0,28 s. Pri prezri ponovitev 500 ms drugi pritisk ne šteje.',
  past: 'Večje stikalo uporabiti kot rešitev težave, ki je v pravilu obdelave.',
  rel: ['namera-dogodek-odziv', 'vhodna-naprava-dogodek', 'os-aplikacija'],
  vir: 'P02, modul 3; P09, del 01'
},
{
  id: 'stikalo', p: 'p09', s: 'B', t: 'Stikalo v razredu',
  d: 'Vhodna naprava z enim (ali več) aktivacijskimi dogodki, ki jo v razredu uporabljamo za vzrok–posledico, predvajanje enega sporočila ali izbiro.',
  r: [
    'Vzrok–posledica: pritisk sproži dogodek (npr. glasbo); namenski pritisk je lahko relevanten dokaz, če je to cilj. Eno sporočilo: komunikator, kot je BIGmack, predvaja posneto sporočilo. Izbira: s pregledovanjem učenec izbira med več možnostmi.',
    'Pregled raziskav (Roche idr., 2015; 18 študij) je poročal o dosledno pozitivnih izsledkih pri uporabi stikal; učinek pri konkretnem učencu kljub temu preverimo.'
  ],
  pr: 'Učenka s stikalom sproži predvajanje pesmi; cilj je namenski pritisk. Pri drugem cilju (izbira med dvema sporočiloma) potrebujemo pregledovanje in drugačen dokaz.',
  past: 'Uporabo stikala šteti za nižjo raven kompetence.',
  rel: ['linearno-pregledovanje', 'ravni-digcomp', 'nastavitve-stikala'],
  vir: 'P09 v3, prosojnica 7'
},
{
  id: 'sledenje-pogledu', p: 'p09', s: 'B', t: 'Sledenje pogledu', aka: ['Midas touch', 'Čas zadrževanja'],
  d: 'Alternativni vnos, pri katerem kamera sledi pogledu; izbiro običajno sproži zadrževanje pogleda (čas zadrževanja) ali drug signal.',
  r: [
    'Težava »Midasovega dotika«: če bi vse, kar pogledamo, sprožilo dejanje, bi uporabnik izbiral nenamerno. Zato nastavljamo čas zadrževanja in velikost ciljev. Potrebni so individualni preizkus, kalibracija in primerna postavitev; spremembe položaja, svetlobe in utrujenosti vplivajo na delovanje.',
    'Majhna študija (Borgestig idr., 2017; 10 otrok, brez kontrolne skupine) je poročala o doseženih 35 od 58 ciljev po 9–10 mesecih; rezultata ne posplošujemo.'
  ],
  pr: 'Učenec z gibi glave vodi kazalec prek kamere in pogosto zgreši. Spremenimo samo osvetlitev in primerjamo napačne izbire, trajanje in njegov opis napora (P02, primer 4).',
  past: 'Opremo šteti za zagotovilo primernosti za vsako nalogo ali uporabnika.',
  rel: ['vhodna-naprava-dogodek', 'velikost-cilja', 'nadzorovan-preizkus'],
  vir: 'P09 v3, prosojnica 8'
},
{
  id: 'tts', p: 'p09', s: 'C', t: 'Besedilo v govor', aka: ['TTS', 'Sinteza govora', 'Branje na glas'],
  d: 'Pretvorba digitalnega besedila v sintetizirani govor; omogoča poslušanje besedila, ki ima besedilno plast.',
  r: [
    'Potrebujemo besedilno plast, primeren glas (jezik) in nadzor predvajanja: ustavitev, ponovitev, izbiro odstavka, hitrost. TTS ne zapisuje narekovane razlage in ne »bere« slike brez dodatne obdelave (OCR).',
    'Pri pretvorbi preverimo ohranitev pomena, na primer izgovor enot in okrajšav. Primeri orodij v slovenščini: Potopni bralnik, eBralec. Metaanaliza (Wood idr., 2018; 22 študij) je za branje s podporo TTS poročala o majhnem do zmernem povprečnem učinku (d = 0,35) na bralno razumevanje.'
  ],
  pr: 'Eva prebere dolgo besedilo počasi; pri predmetni nalogi z vodenim poslušanjem po odsekih primerja odnose med organizmi. Uspeh pri vsebini ni dokaz izboljšanja dekodiranja, ki ga vadi posebej.',
  past: 'Zamenjati TTS in prepoznavanje govora ali poslušanje enačiti z razumevanjem.',
  rel: ['bralnik-zaslona', 'stt', 'funkcija-dostop-dosezek', 'glas'],
  vir: 'P01, »Funkcija, dostop in učinek«; P09, del 02'
},
{
  id: 'bralnik-zaslona', p: 'p09', s: 'C', t: 'Bralnik zaslona', aka: ['Dostopnostno drevo', 'NVDA'],
  d: 'Program, ki omogoča branje in krmarjenje po elementih vmesnika z govorom ali brajevo vrstico; informacije dobi iz programske strukture (dostopnostnega drevesa).',
  r: [
    'Za razliko od TTS bralnik zaslona omogoča tudi orientacijo in upravljanje po naslovih, povezavah, poljih in gumbih. Potrebuje smiselno strukturo, imena kontrolnikov in tipkovnični dostop.',
    'Nedostopna vsebina ne postane dostopna z menjavo bralnika: ovira je v izvornem gradivu.'
  ],
  pr: 'Ema s TTS posluša odstavek, a ne najde razdelka »Potek« in gumba »Pošlji«. Preizkusimo bralnik zaslona, ki sporoča naslove in gumbe, in preverimo, ali ima gradivo strukturo in poimenovan gumb.',
  past: 'Oviro pripisati učenki ali pripomočku, preden pregledamo izvorno gradivo.',
  rel: ['tts', 'pomenska-struktura', 'ime-vloga-stanje', 'dostopni-dokumenti'],
  vir: 'P09, del 02; zgodba Sara'
},
{
  id: 'stt', p: 'p09', s: 'C', t: 'Govor v besedilo', aka: ['STT', 'Narek', 'Prepoznavanje govora'],
  d: 'Zajem govora v predlog besedilnega zapisa, ki ga uporabnik preveri in po potrebi popravi.',
  r: [
    'Potrebujemo mikrofon, podporo jeziku (v nekaterih orodjih je slovenščina predogledni jezik z manjšo natančnostjo in ločili), preizkus hrupa in zasebnosti. Narek ne zagotovi pravilnega prepisa ali dobre vsebinske razlage.',
    'Del preizkusa je učenčev pregled in popravek zapisa, ne le nastanek besedila. Ista funkcija lahko v tišini in med skupinskim pogovorom da drugačen rezultat.'
  ],
  pr: 'Učenka narekuje »Pesek se ni raztopil«, zapis pa se glasi »Pesek se je raztopil«: pomen se je spremenil. »25 °C« zapisano kot »25 stopinj Celzija« pa pomena ne spremeni.',
  past: 'Uspeh učiteljevega prikaza v tišini šteti za dokaz delovanja med skupinskim poskusom.',
  rel: ['tts', 'wer', 'samodejni-podnapisi', 'tri-ravni'],
  vir: 'P09, del 02; primer Tina'
},
{
  id: 'ocr', p: 'p09', s: 'C', t: 'Optično prepoznavanje znakov', aka: ['OCR'],
  d: 'Obdelava, ki iz slike besedila predlaga besedilni zapis; lahko vsebuje napake v znakih, številkah in vrstnem redu.',
  r: [
    'OCR je vmesni korak, ne potrditev dostopnosti. Prepoznano besedilo primerjamo z izvirnikom in preverimo vrstni red povedi in stolpcev ter izpuščene, dodane ali spremenjene informacije. Tabela se lahko premeša.',
    'Visok delež prepoznanih besed ne zagotovi pravilnega poteka navodila. Če zajem dveh stolpcev ni zanesljiv, preizkusimo ločen zajem stolpca ali pripravljeno besedilno različico.'
  ],
  pr: 'Navodilo v dveh stolpcih: prepoznano besedilo vsebuje vse besede, a poved o zapisu je pred povedjo o mešanju. Pretvorba ni ustrezna.',
  past: 'Ustreznost presoditi po tem, da ni napačno prepoznanih črk.',
  rel: ['besedilo-slika-besedila', 'wer', 'dostopni-dokumenti'],
  vir: 'P02, modul 5; P09, del 02'
},
{
  id: 'wer', p: 'p09', s: 'C', t: 'Delež napačnih besed', aka: ['WER'], poskus: 'wer',
  d: 'Mera, ki šteje zamenjane, izpuščene in dodane besede glede na izvirnik in jih deli s številom besed izvirnika.',
  r: [
    'Na postajah P09 ločil in velikih začetnic ne štejemo. WER je uporaben povzetek, ne pove pa, ali je napaka spremenila pomen: ena zamenjana beseda lahko obrne opažanje. Razlika »°C« ↔ »stopinj Celzija« ni nujno napaka.'
  ],
  pr: '»Pesek se ni raztopil« → »Pesek se je raztopil«: ena zamenjava od štirih besed (WER 25 %), pomen pa je nasproten.',
  past: 'Nizek WER šteti za dokaz ohranjenega pomena.',
  rel: ['stt', 'ocr', 'samodejni-podnapisi'],
  vir: 'Simulator stikala in gradivo za postaje, zavihek 3'
},
{
  id: 'neposredna-posredna-izbira', p: 'p09', s: 'D', t: 'Neposredna in posredna izbira',
  d: 'Pri neposredni izbiri učenec izbere želeno možnost neposredno (dotik, miška, pogled); pri posredni izbiri (pregledovanje) označitev potuje po možnostih, učenec pa izbiro potrdi.',
  r: [
    'Pregledovanje ni nujno najhitrejši način; napačen tempo oteži izbiro. Komunikacijske aplikacije (npr. TD Snap) pogosto podpirajo dotik, pogled in pregledovanje.'
  ],
  pr: 'Nika na večjih poljih izbira neposredno; pri majhnih je izbira manj zanesljiva.',
  past: 'Pregledovanje izbrati samo zato, ker učenec uporablja stikalo, brez preizkusa drugih poti.',
  rel: ['linearno-pregledovanje', 'vrsticno-stolpcno', 'koracno-pregledovanje'],
  vir: 'P09, del 03'
},
{
  id: 'linearno-pregledovanje', p: 'p09', s: 'D', t: 'Linearno pregledovanje', poskus: 'pregledovanje',
  d: 'Označitev samodejno potuje po posameznih možnostih eno za drugo; učenec z enim stikalom potrdi izbiro, ko je cilj označen.',
  r: [
    'Število označitev do cilja je njegovo zaporedno mesto k. Pri mreži 30 enako verjetnih ciljev je povprečje (30 + 1) / 2 = 15,5 označitve.',
    'Pregledovanje s stikalom je zaporedno označevanje možnosti, med katerimi uporabnik izbere s pritiskom (P06). Hitrost, število in vrstni red možnosti so del individualne nastavitve.'
  ],
  pr: 'T je 21. znak v mreži 5 × 6, zato linearno potrebuje 21 označitev in eno pravočasno potrditev.',
  past: 'Iz števila označitev sklepati, kateri način ustreza učencu.',
  rel: ['vrsticno-stolpcno', 'neposredna-posredna-izbira', 'casovna-omejitev'],
  vir: 'P09, del 03; simulator, zavihek 2'
},
{
  id: 'vrsticno-stolpcno', p: 'p09', s: 'D', t: 'Vrstično-stolpčno pregledovanje', poskus: 'pregledovanje',
  d: 'Označitev najprej potuje po vrsticah; ko učenec potrdi vrstico, potuje po znakih v njej, učenec pa z istim stikalom potrdi znak.',
  r: [
    'Število označitev je r + s (vrstica in stolpec cilja). Povprečje za mrežo 5 × 6 je (5 + 1) / 2 + (6 + 1) / 2 = 6,5. **Dve potrditvi ne pomenita dveh stikal.**',
    'To je teoretična primerjava; ne dokazuje manj napora ali krajše dejanske izvedbe. Primerjamo isti cilj, mrežo in hitrost ter beležimo pravilnost, pritiske, pomoč in učenčev občutek nadzora.'
  ],
  pr: 'T (4. vrstica, 3. stolpec): 4 + 3 = 7 označitev in dve pravočasni potrditvi.',
  past: '»Drugi način uporablja dve stikali in je zato boljši za vsakega učenca.«',
  rel: ['linearno-pregledovanje', 'koracno-pregledovanje', 'omejen-sklep'],
  vir: 'P09, del 03; simulator, zavihek 2'
},
{
  id: 'koracno-pregledovanje', p: 'p09', s: 'D', t: 'Koračno pregledovanje',
  d: 'Pregledovanje z dvema stikaloma: eno premakne označitev, drugo izbere; tempo določa uporabnik.',
  r: [
    'Pri samodejnem pregledovanju tempo določa nastavitev, pri koračnem uporabnik. Katera primerjava je smiselna, določi vprašanje: pot do cilja (linearno ali vrstično-stolpčno) ali nadzor tempa (samodejno ali koračno).'
  ],
  pr: 'Lukov način A: eno stikalo in samodejni pomik. Način B: dve stikali za pomik in izbiro v njegovem tempu.',
  past: 'Zamešati primerjavo poti z primerjavo nadzora tempa.',
  rel: ['vrsticno-stolpcno', 'delez-samostojnih'],
  vir: 'P09, del 03'
},
{
  id: 'aak', p: 'p09', s: 'E', t: 'Dopolnilna in nadomestna komunikacija',
  aka: ['AAK', 'NDK', 'PINK', 'Podporna in nadomestna komunikacija', 'Augmentative and Alternative Communication'],
  d: 'Metode in sredstva, ki podpirajo ali nadomeščajo govor pri sporazumevanju; omogočajo lastno sporočilo, vprašanje, zavrnitev in popravek.',
  r: [
    'Učenec ni omejen na učiteljeve vnaprej pripravljene odgovore. Partner počaka na odgovor in se odzove na dejansko sporočilo. Število simbolov ni merilo kakovosti sporazumevanja; ni predpogoja, ki bi upravičil odlaganje podpore AAK.',
    'Podpora je lahko fizična (komunikacijska tabla) ali elektronska (sistem z govornim izhodom). Govorni izhod sam ne zagotovi avtonomnega sporazumevanja. V gradivih predmeta se uporabljajo kratice AAK, NDK in PINK.'
  ],
  pr: 'Nika ima na tabli samo »Sol se je raztopila« in »Pesek je ostal na dnu«. Želi vprašati, ali lahko poskus ponovi; sogovornik izbere prvo trditev namesto nje. Izbira odraslega ne dokazuje Nikinega sporočila.',
  past: 'Ponovitev pripravljene povedi šteti za lastno sporazumevanje.',
  rel: ['komunikacijski-partner', 'ujemanje-lastnosti', 'konstruktivno-aak', 'aac-aak'],
  vir: 'P09, del 01; zgodba Nika; Študijska literatura L6',
  lit: [{ t: 'ASHA: Augmentative and Alternative Communication (Practice Portal)', u: 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/' }]
},
{
  id: 'komunikacijski-partner', p: 'p09', s: 'E', t: 'Komunikacijski partner', aka: ['Pregledovanje s sogovornikom', 'Osebni komunikacijski vodič'],
  d: 'Sogovornik, ki počaka, modelira, se odzove na uporabnikovo dejansko sporočilo in preveri pomen; pri pregledovanju s sogovornikom ponuja možnosti, uporabnik pa potrdi z zanesljivim signalom.',
  r: [
    'Sogovornik ne sme voditi vsebine ali ugibanja predstavljati kot uporabnikov odgovor. Učenje uporabe vključuje tudi sogovornike: družino, sošolce, učitelje.',
    'Osebni komunikacijski vodič opredeli, kako uporabnik želi sporazumevati in kako ga podpreti; ne nadomesti neposrednega pogovora z njim.'
  ],
  pr: 'Odrasli Niki pogosto dopolnijo sporočilo, še preden ga dokonča. Pri razširjeni tabli in čakanju sogovornika Nika v treh pogovorih začne 5, 6 in 6 sporočil sama ter uporabi tudi »ne strinjam se«.',
  past: 'Pohvaliti »pravilen odgovor«, ki ga je izbral odrasli.',
  rel: ['aak', 'kdo-odloca'],
  vir: 'P09; aplikacija Podporna tehnologija v praksi, zgodba Nika'
},
{
  id: 'ujemanje-lastnosti', p: 'p09', s: 'E', t: 'Ujemanje lastnosti', aka: ['Feature matching'],
  d: 'Izbira podpore na podlagi ujemanja lastnosti pripomočka s potrebami, močmi in okolji uporabnika, ne na podlagi imena izdelka.',
  r: [
    'Primerjamo lastnosti (način izbire, besedišče, jeziki, nosilec, napajanje, rezerva) z dokazi o uporabniku. Pri večjezičnem uporabniku preverimo jezikovno dostopnost.'
  ],
  pr: 'Amir uporablja ključne besede v slovenščini in domačem jeziku. Nova tablica samo v slovenščini ne upošteva domačega sporazumevanja in dogovorjenih nastavitev.',
  past: 'Izbrati najbolj znan izdelek brez primerjave lastnosti s potrebami.',
  rel: ['aak', 'sett', 'prehod-okolij'],
  vir: 'Študijska literatura L6 (ASHA); aplikacija Podporna tehnologija v praksi'
},
{
  id: 'sett', p: 'p09', s: 'F', t: 'SETT', aka: ['Student, Environments, Tasks, Tools'],
  d: 'Okvir (Zabala) za sodelovalno urejanje informacij pred izbiro podpore: učenec, okolja, naloge in nato orodja, s ponovnim preverjanjem predpostavk.',
  r: [
    '**S** – kaj želi učenec opraviti sam, kaj že zmore, kako izrazi mnenje. **E** – kje in s kom bo delal, kakšna pomoč je na voljo. **T** (naloge) – kateri konkretni koraki sestavljajo nalogo. **T** (orodja) – šele nato orodja, nastavitve, strategije in način preizkusa.',
    'Izbor je utemeljen preizkus: skupaj opredelimo oviro, pripravimo gradivo, naučimo uporabo ene funkcije, omogočimo vajo, nato ločeno zabeležimo izvedbo, pomoč, napor in učenčev odziv. Če preizkusa še ni bilo, napišemo načrt in pričakovani dokaz, ne izmišljenih rezultatov.'
  ],
  pr: 'Pot od naloge do dokaza: 1 naloga in učni cilj; 2 učenec in njegova odločitev; 3 okolje, sodelujoči in pomoč; 4 funkcija, orodje in učenje uporabe; 5 preizkus celotnega opravila; 6 dokaz, odziv in naslednja odločitev.',
  past: 'Najprej izbrati napravo in šele nato iskati nalogo zanjo.',
  rel: ['qiat', 'delez-samostojnih', 'omejen-sklep', 'strokovna-odlocitev'],
  vir: 'P09, del 04; Študijska literatura L2',
  lit: [{ t: 'Zabala (2002): A brief introduction to the SETT framework', u: 'https://www.joyzabala.com/_files/ugd/f175f6_f2bae0b2b12942eda4fd66c7467059d0.pdf' }]
},
{
  id: 'qiat', p: 'p09', s: 'F', t: 'Kazalniki kakovosti QIAT', aka: ['QIAT'],
  d: 'Kazalniki kakovosti storitev podporne tehnologije (presoja potreb, uvajanje, preverjanje učinka, prehod) s pogostimi napakami, ki jih pomagajo prepoznati.',
  r: [
    'Presoja potreb poteka timsko, funkcionalno in v običajnih okoljih, z dokumentiranimi utemeljitvami. Uvajanje vključuje odgovornosti, učenje uporabe, vzdrževanje in načrt zbiranja podatkov; preverjanje učinka zahteva številčne in opisne kazalnike ter ponovno presojo.',
    'QIAT izhaja iz ameriškega sistema; pravne omembe razumemo kot kontekst vira, ne kot pravila slovenskega sistema.'
  ],
  pr: 'Načrt uvajanja z nosilcem, rokom, rezervno rešitvijo ter enim številčnim in enim opisnim kazalnikom.',
  past: 'Načrt omejiti na nabavo pripomočka.',
  rel: ['sett', 'prehod-okolij', 'uporabnost-opuscanje'],
  vir: 'Študijska literatura L3, L4, L8',
  lit: [{ t: 'QIAT: Indicators', u: 'https://qiat.org/indicators/' }]
},
{
  id: 'uporabnost-opuscanje', p: 'p09', s: 'F', t: 'Uporabnost in opuščanje pripomočkov',
  d: 'Podpora je uporabna, ko jo uporabnik dejansko uporablja pri svoji dejavnosti; neusklajen izbor, brez upoštevanja uporabnika, pogosto vodi v opuščanje.',
  r: [
    'Raziskava Phillipsa in Zhaa (1993) pri 227 odraslih je pokazala, da je bilo opuščenih 29,3 % pripomočkov. Učenčevo mnenje ni dodatek po nakupu, temveč del izbire in presoje podpore.'
  ],
  pr: 'Tina pove, da ji je narek manj naporen kot tipkanje, želi pa ohraniti možnost popravka s tipkami. To upoštevamo pri naslednjem preizkusu.',
  past: 'Izbrati podporo brez učenčevega glasu.',
  rel: ['sett', 'delez-samostojnih', 'qiat'],
  vir: 'P09 v3, prosojnica 25'
},
{
  id: 'delez-samostojnih', p: 'p09', s: 'F', t: 'Delež samostojno pravilnih izbir',
  d: 'Pri preizkusu ločimo pravilne izbire od samostojnih pravilnih izbir in delež računamo le iz dejansko izvedenih priložnosti.',
  r: [
    'Seja, ki odpade (npr. zaradi prazne baterije), nima izvedenih priložnosti in je ne pretvorimo v napačne odgovore; izpad upoštevamo pri zanesljivosti izvedbe. Pravilna izbira po namigu ne sodi med samostojne.',
    'Poleg deleža zabeležimo pomoč, napor in učenčev odziv.'
  ],
  pr: 'Luka z A: 4 seje po 8 priložnosti, pravilno 16/32 (50 %), samostojno 14/32 (približno 44 %). Z B: samostojno 18/24 (75 %); ena seja B je odpadla. Luka je B trikrat označil za lažji.',
  past: 'Odpadlo sejo šteti kot osem napak.',
  rel: ['omejen-sklep', 'koracno-pregledovanje', 'sett'],
  vir: 'P09, del 04; izpitna vaja'
},
{
  id: 'omejen-sklep', p: 'p09', s: 'F', t: 'Omejen sklep',
  d: 'Sklep iz preizkusa omejimo na opisano nalogo, seje in pogoje ter iz njega izpeljemo naslednji preizkus, ne splošne prednosti za vse učence ali naloge.',
  r: [
    'Lukovi podatki podpirajo nadaljnji preizkus B pri daljši nalogi in pogovor o naporu; ne dokazujejo, da je B boljši za vsako nalogo ali za vse učence. Preverimo še napor, zanesljivost in razloge za dvojne pritiske pri A ter pripravimo rezervno pot ob tehnični težavi.'
  ],
  pr: '»V izvedenih sejah je Luka z B samostojno pravilno izbral 18 od 24 možnosti, z A 14 od 32; B je označil za lažji. To podpira preizkus B pri daljši nalogi.«',
  past: 'Iz kratkega preizkusa sklepati o trajni ali splošni prednosti.',
  rel: ['delez-samostojnih', 'previdna-razlaga', 'dokaz-popravka', 'nadzorovan-preizkus'],
  vir: 'P09, del 04'
},
{
  id: 'prehod-okolij', p: 'p09', s: 'F', t: 'Prehod med okolji',
  d: 'Pri prehodu v novo okolje prenesemo ne le opremo, temveč tudi nastavitve, znanje, odgovornosti in rezervne rešitve; podpora sledi človeku in dejavnosti.',
  r: [
    'Kontrolni seznam pripravimo pred prehodom, ob njem in po njem. Prenos datoteke ni celoten prehod; preverimo delovanje v novih prostorih, jezike in podporo več odraslih. Vključitev uporabnika ostaja ključna.'
  ],
  pr: 'Amir prehaja k predmetnemu pouku: »Nočem v vsaki učilnici znova razlagati, kako se pogovarjam.«',
  past: 'Napravo predati brez dogovora o nastavitvah in rezervi.',
  rel: ['qiat', 'ujemanje-lastnosti', 'komunikacijski-partner'],
  vir: 'Študijska literatura L8; zgodba Amir'
},
{
  id: 'zuopp', p: 'p09', s: 'F', t: 'Podporna tehnologija v slovenskem sistemu', aka: ['ZUOPP-1'],
  d: 'Po ZUOPP-1 odločba o usmeritvi vsebuje tudi prilagoditve prostora in opreme ter uporabo prilagojene in pomožne izobraževalne tehnologije.',
  r: [
    'Strokovno izhodišče tujih virov (QIAT, ASHA) ločimo od pravne ureditve v Sloveniji. Za svetovanje o pripomočkih se šola lahko obrne na specializirane strokovne centre.'
  ],
  pr: 'V individualiziranem programu zapišemo, katera podpora se uporablja, kdo skrbi za vzdrževanje in kako preverjamo učinek.',
  past: 'Ameriške pravne zahteve iz literature razumeti kot slovenska pravila.',
  rel: ['podporna-tehnologija', 'qiat'],
  vir: 'P09 v3, zaključek (V praksi)'
}
);
