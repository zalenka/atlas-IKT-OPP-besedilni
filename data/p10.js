/* P10 (P10–P11) · Umetna inteligenca v izobraževanju */
window.ATLAS.pojmi.push(
{
  id: 'sistem-ui', p: 'p10', s: 'A', t: 'Sistem umetne inteligence', aka: ['UI', 'Definicija OECD'],
  d: 'Strojni sistem, ki iz vhodnih podatkov za izrecne ali implicitne cilje sklepa, kako ustvariti izhode, kot so napovedi, priporočila, odločitve ali nova vsebina (opredelitev OECD).',
  r: [
    'Sistemi UI se razlikujejo po stopnji samostojnosti in prilagodljivosti po uvedbi. Ključna beseda je **sklepa**: program s stalnim pravilom »če pritisneš gumb, predvajaj zvok« ni sistem UI v tem pomenu.',
    'Strojno učenje je temelj večine sodobnih sistemov UI, ne le generativne UI. Generativna UI, obdelava naravnega jezika in veliki jezikovni modeli so podmnožice širšega področja.'
  ],
  pr: 'Komunikacijska tabla, ki po učenčevih preteklih izbirah predlaga naslednji simbol, sklepa iz podatkov; tabla s stalnim razporedom simbolov ne.',
  past: 'Vsako digitalno orodje imenovati UI.',
  rel: ['racionalni-agent', 'strojno-ucenje', 'gui', 'pismenost-ui'],
  vir: 'P10, 1. del, sklop 01',
  lit: [{ t: 'OECD: Explanatory memorandum on the updated OECD definition of an AI system (2024)', u: 'https://www.oecd.org/en/publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_623da898-en.html' }]
},
{
  id: 'pismenost-ui', p: 'p10', s: 'A', t: 'Pismenost o UI',
  d: 'Znanje in spretnosti, s katerimi uporabnik razume, kako sistemi UI delujejo, kje se motijo, in jih odgovorno uporablja ter presoja njihove izhode.',
  r: [
    'Akt EU o umetni inteligenci v 4. členu od 2. februarja 2025 od ponudnikov in uvajalcev sistemov UI zahteva ukrepe za zadostno pismenost o UI njihovega osebja.',
    'Za učitelja SRP pismenost pomeni tudi: ločiti uspeh ob pomoči od samostojnega znanja, varovati osebne podatke učencev in preveriti, ali osnutek ohrani pomen.'
  ],
  pr: 'Aktivnost »Je to UI?«: učenci razvrščajo vsakdanja orodja in utemeljijo, ali sistem iz podatkov sklepa ali izvaja stalno pravilo.',
  past: 'Pismenost o UI enačiti z znanjem pisanja pozivov.',
  rel: ['sistem-ui', 'izmisljanje', 'osebni-podatki-poziv'],
  vir: 'P10, 1. del, uvod'
},
{
  id: 'racionalni-agent', p: 'p10', s: 'A', t: 'Racionalni agent',
  d: 'Agent, ki izbere dejanje z najboljšim pričakovanim izidom glede na cilj in razpoložljive podatke (Russell in Norvig).',
  r: [
    'Kakovost odločitve je odvisna od tega, kako je cilj opredeljen. Če cilj ne vključuje pomembnega pogoja, je »najboljša« odločitev za uporabnika lahko neuporabna.'
  ],
  pr: 'Navigacija uporabniku vozička predlaga najkrajšo pot do učilnice, na poti pa so stopnice brez dvigala. Popravek cilja: najprej omejimo izbiro na prehodne poti, nato med njimi iščemo najkrajšo.',
  past: 'Racionalnost razumeti kot posnemanje človeškega mišljenja.',
  rel: ['sistem-ui'],
  vir: 'P10, 1. del, sklop 01; Russell in Norvig (2021)'
},
{
  id: 'strojno-ucenje', p: 'p10', s: 'B', t: 'Strojno učenje', aka: ['SU', 'Uteži'],
  d: 'Pristop, pri katerem model iz primerov izlušči vzorce in pri učenju na podlagi napake prilagaja uteži, namesto da bi pravila zapisal programer.',
  r: [
    'Če model prepozna vse posnetke iz učne zbirke, še ne vemo, kako bo deloval v drugi učilnici; za preizkus potrebujemo **nove primere**, ki jih pri učenju ni videl.',
    'Načina učenja prepoznamo po tem, katere informacije dobi sistem med učenjem: [nadzorovano](#/pojem/nadzorovano), [nenadzorovano](#/pojem/nenadzorovano) ali [spodbujevano](#/pojem/spodbujevano) učenje.'
  ],
  pr: 'V Teachable Machine naučimo model ločiti dve kretnji. Preizkus z drugim ozadjem pokaže, ali se je naučil kretnje ali ozadja.',
  past: 'Uspeh na učnih primerih šteti za dokaz delovanja v novih okoliščinah.',
  rel: ['ucni-podatki', 'pretirano-prilagajanje', 'ucenje-inferenca', 'nadzorovano'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'nadzorovano', p: 'p10', s: 'B', t: 'Nadzorovano učenje',
  d: 'Model se uči iz primerov, pri katerih je pravilni odgovor (oznaka) že podan; napoved primerja z oznako in prilagodi uteži.',
  r: [
    'Označeni učni primeri so podatki z oznakami, na primer slike z zapisanim razredom »mačka« ali »pes«.'
  ],
  pr: 'Model prepoznavanja rokopisa se uči na zapisih črk, pri katerih je pravilna črka označena.',
  past: 'Misliti, da se pri učenju popravljajo oznake, da ustrezajo napovedim.',
  rel: ['strojno-ucenje', 'nenadzorovano', 'spodbujevano', 'ucni-podatki'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'nenadzorovano', p: 'p10', s: 'B', t: 'Nenadzorovano učenje',
  d: 'Model sam poišče skupine ali vzorce v neoznačenih podatkih; skupine niso določene vnaprej.',
  r: [
    'Pomen najdenih skupin mora razložiti človek: model pove, kateri primeri so si podobni, ne pa, zakaj je to za nalogo pomembno.'
  ],
  pr: 'Model razvrsti neoznačene posnetke govora v skupine podobnih glasov.',
  past: 'Najdene skupine šteti za vnaprej znane kategorije.',
  rel: ['nadzorovano', 'spodbujevano', 'strojno-ucenje'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'spodbujevano', p: 'p10', s: 'B', t: 'Spodbujevano učenje', aka: ['Okrepitveno učenje'],
  d: 'Agent preizkuša dejanja in prejema nagrade glede na njihove posledice; učno informacijo daje nagrada za dejanje.',
  r: [
    'Za razliko od nadzorovanega učenja agent ne dobi pravilnega odgovora za vsak primer, temveč povratno informacijo o uspešnosti zaporedja dejanj.'
  ],
  pr: 'Simulirani robot se nauči priti do cilja, ker dobi nagrado, ko pride bliže, in kazen, ko trči v oviro.',
  past: 'Zamenjati nagrado s pravilno oznako.',
  rel: ['nadzorovano', 'nenadzorovano', 'racionalni-agent'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'ucni-podatki', p: 'p10', s: 'B', t: 'Učni podatki',
  d: 'Primeri, iz katerih se model uči; njihova raznolikost, kakovost oznak in podobnost z okoliščinami uporabe vplivajo na delovanje in pristranskost.',
  r: [
    'Če v učnih podatkih manjkajo določene okoliščine (ozadja, pisave, glasovi, osebe), model v njih pogosto deluje slabše. Iz nabora izhodov pa ne moremo zanesljivo določiti sestave učnih podatkov.'
  ],
  pr: 'Model prepoznava kretnje samo pred belo steno. Preverimo ga na novih posnetkih z različnimi ozadji, kakršna pričakujemo pri pouku.',
  past: 'Kakovost modela presoditi po številu kretenj v učni zbirki.',
  rel: ['strojno-ucenje', 'pretirano-prilagajanje', 'pristranskost'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'pretirano-prilagajanje', p: 'p10', s: 'B', t: 'Pretirano prilagajanje', aka: ['Overfitting', 'Posploševanje'],
  d: 'Napaka modela, ki se preveč prilagodi učnim primerom in zato slabo posplošuje na nove primere.',
  r: [
    'Pretirano prilagajanje je lastnost naučenega modela, ne lastnost podatkov. Prepoznamo ga po razliki med uspehom na učnih in na novih primerih.'
  ],
  pr: 'Model za rokopis na učnih zapisih doseže 99 od 100, na zapisih novih piscev pa precej manj. Preverimo pretirano prilagajanje in raznolikost pisav v učnem naboru.',
  past: 'Kot pričakovani uspeh pri novih piscih navesti rezultat na učnih primerih.',
  rel: ['strojno-ucenje', 'ucni-podatki'],
  vir: 'P10, 1. del, sklop 01'
},
{
  id: 'umetni-nevron', p: 'p10', s: 'B', t: 'Umetni nevron', globlje: true,
  d: 'Osnovna računska enota nevronske mreže: izhod = aktivacija(w · x + b), kjer so w uteži, x vhodi in b pristranskost (bias).',
  r: [
    'Uteži določajo prispevek posameznih vhodov. Pri učenju se uteži in pristranskost prilagajajo tako, da se napaka zmanjšuje; aktivacijska funkcija omogoči nelinearne odnose.'
  ],
  pr: 'Nevron z dvema vhodoma: če je w₁ velika in w₂ majhna, ima prvi vhod večji vpliv na izhod.',
  past: 'Umetni nevron enačiti z biološkim nevronom.',
  rel: ['strojno-ucenje', 'ucenje-inferenca'],
  vir: 'P10, dodatek'
},
{
  id: 'gui', p: 'p10', s: 'C', t: 'Generativna umetna inteligenca', aka: ['GUI', 'Generativna UI'],
  d: 'UI, ki ustvarja novo vsebino, na primer besedilo, slike, zvok ali kodo, na podlagi vzorcev iz učnih podatkov in danega konteksta.',
  r: [
    'Tekoč, prepričljiv odgovor ni dokaz točnosti. GUI pri delu učitelja SRP lahko pomaga pri osnutkih (prilagojeno besedilo, vprašanja, povratna informacija, mini aplikacija), vendar učitelj preveri pomen, dostopnost in ustreznost cilju.'
  ],
  pr: 'GUI pripravi osnutek vaje »Kje imamo danes šport?«; učiteljica preveri, ali poenostavitev ohrani pogoj »če dežuje«.',
  past: 'Osnutek GUI uporabiti brez preverjanja.',
  rel: ['llm', 'izmisljanje', 'preverjanje-osnutka', 'ui-avtorstvo'],
  vir: 'P10, 1. del, sklop 02'
},
{
  id: 'llm', p: 'p10', s: 'C', t: 'Veliki jezikovni model', aka: ['LLM', 'Transformer'],
  d: 'Model, ki pri tvorjenju besedila glede na kontekst izračuna verjetnosti naslednjega žetona in nadaljevanje izbere korak za korakom.',
  r: [
    'Pet korakov: besedilo razdeli na [žetone](#/pojem/zeton), vsakemu priredi [vektor](#/pojem/vektor), z [večglavo samopozornostjo](#/pojem/samopozornost) poveže žetone v kontekstu, izračuna [verjetnosti nadaljevanj](#/pojem/verjetnost-naslednjega) in nadaljevanje izbere z vzorčenjem; nato postopek ponovi z dopolnjenim kontekstom.',
    'Model napove naslednji **žeton**, ne besede, in poziv **obdela**, ne »razume« v človeškem pomenu. Klepetalnik je aplikacija, v kateri je model ena od sestavin (poleg npr. iskanja in pravil).'
  ],
  pr: 'V povedi »Mačka sedi na …« se dobro prilega več nadaljevanj; za ugotovitev, kje je mačka v resnici, potrebujemo dokaz.',
  past: 'Tekočnost odgovora šteti za dokaz, da model ve, kaj je res.',
  rel: ['zeton', 'verjetnost-naslednjega', 'kontekstno-okno', 'izmisljanje'],
  vir: 'P10, 1. del, sklop 02; vaja P10–P11, str. 23–27'
},
{
  id: 'zeton', p: 'p10', s: 'C', t: 'Žeton', aka: ['Token'],
  d: 'Osnovna enota, na katero jezikovni model razdeli besedilo; lahko je beseda, del besede ali ločilo.',
  r: [
    'Delitev je odvisna od uporabljenega razčlenjevalnika. Tri besede ne pomenijo nujno treh žetonov; vsak žeton dobi svojo številčno oznako.'
  ],
  pr: 'V poenostavljenem zgledu se »Mačka sedi na« razdeli na štiri žetone: »Ma«, »čka«, » sedi« in » na« (zadnja dva s presledkom na začetku).',
  past: 'Misliti, da model napoveduje cele besede.',
  rel: ['llm', 'vektor', 'kontekstno-okno'],
  vir: 'Vaja P10–P11, »Kako jezikovni model ustvari odgovor?«'
},
{
  id: 'vektor', p: 'p10', s: 'C', t: 'Vektor žetona', aka: ['Vložitev'],
  d: 'Urejen seznam števil, ki ga model priredi številčni oznaki žetona in s katerim lahko računa.',
  r: [
    'Višja številčna oznaka ne pomeni pomembnejšega žetona; oznaka le omogoči izbiro ustreznega vektorja. O povezavah med žetoni v konkretnem stavku odloča tudi kontekst.'
  ],
  pr: 'Žeton » na« ima isto oznako v »Mačka sedi na« in »Učitelj piše na«, vendar se v obdelavi poveže z različnimi informacijami.',
  past: 'Številko žetona razlagati kot pomen ali pomembnost.',
  rel: ['zeton', 'samopozornost'],
  vir: 'Vaja P10–P11, korak 2'
},
{
  id: 'samopozornost', p: 'p10', s: 'C', t: 'Večglava samopozornost', aka: ['Self-attention'],
  d: 'Del transformerja, s katerim model pri obdelavi žetona upošteva informacije iz drugih dostopnih žetonov; različne glave jih lahko različno utežijo.',
  r: [
    'Zato se nadaljevanje spremeni, če spremenimo kontekst, čeprav je zadnji žeton enak.'
  ],
  pr: 'Če »Mačka sedi« zamenjamo z »Učitelj piše«, ostane končni » na« isti, spremenijo pa se informacije, ki jih model poveže z njim, in s tem verjetnosti nadaljevanj.',
  past: 'Pričakovati, da navodilo »upoštevaj prvo sporočilo« zanesljivo obnovi informacijo zunaj kontekstnega okna.',
  rel: ['vektor', 'verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'Vaja P10–P11, korak 3'
},
{
  id: 'verjetnost-naslednjega', p: 'p10', s: 'C', t: 'Verjetnost naslednjega žetona in vzorčenje', poskus: 'zeton',
  d: 'Model za vsak možni naslednji žeton izračuna verjetnost v danem kontekstu; pri vzorčenju izbere enega in postopek ponovi z dopolnjenim kontekstom.',
  r: [
    'Število ponazarja verjetnost nadaljevanja besedila, ne verjetnosti, da je nekaj res. Pri vzorčenju je možnih več izidov, zato lahko isti poziv da različna odgovora. Izbira žetona sama ne spremeni naučenih uteži.'
  ],
  pr: 'Izmišljene vrednosti iz predavanja: »preprogi« 45 %, »stolu« 20 %, »drevesu« 12 %, ostalo 23 %. Sošolec dobi »preprogi«, vi »stolu«: oba izida sta možna pri vzorčenju.',
  past: '»45 % pomeni, da je mačka s tolikšno verjetnostjo res na preprogi.«',
  rel: ['temperatura', 'llm', 'izmisljanje'],
  vir: 'Vaja P10–P11, koraka 4 in 5'
},
{
  id: 'temperatura', p: 'p10', s: 'C', t: 'Temperatura', poskus: 'zeton',
  d: 'Nastavitev, s katero pred vzorčenjem spreminjamo, kako izrazite so razlike med verjetnostmi žetonov; pri nižji vrednosti bolj izstopajo najverjetnejša nadaljevanja.',
  r: [
    'Nižja temperatura daje bolj predvidljive, višja bolj raznolike odgovore. Temperatura ne popravi manjkajočega konteksta ali napačnega vira.'
  ],
  pr: 'Če je navodilo iz začetka dolgega pogovora že zunaj kontekstnega okna, znižanje temperature in ponovitev iste zahteve ne pomagata; ponovimo zahtevo in dodamo zgled želene oblike.',
  past: 'Temperaturo šteti za nastavitev »točnosti«.',
  rel: ['verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'Vaja P10–P11, pojmovne povezave'
},
{
  id: 'kontekstno-okno', p: 'p10', s: 'C', t: 'Kontekstno okno',
  d: 'Omejeni obseg žetonov, ki jih lahko model pri obdelavi upošteva hkrati.',
  r: [
    'V zelo dolgem pogovoru se lahko začetna navodila znajdejo zunaj okna. Pri pripravi gradiva zato ključna navodila ponovimo ob novem besedilu in priložimo kratek zgled želene oblike.'
  ],
  pr: 'Ob novem besedilu ponovimo zahtevo »Vsako navodilo zapiši v svojo vrstico« in priložimo zgled.',
  past: 'Zanašati se, da si model zapomni vse iz začetka pogovora.',
  rel: ['zeton', 'ucenje-inferenca', 'zgled-v-pozivu'],
  vir: 'Vaja P10–P11, kviz »Navodilo iz začetka pogovora«'
},
{
  id: 'ucenje-inferenca', p: 'p10', s: 'C', t: 'Učenje modela in uporaba modela', aka: ['Inferenca'],
  d: 'Pri učenju se na podlagi napake spreminjajo uteži; pri uporabi (inferenci) model z obstoječimi utežmi obdela dodani kontekst.',
  r: [
    'Drugačen odgovor klepetalnika po vašem pojasnilu sam ne dokazuje spremembe uteži: pojasnilo je postalo del konteksta.'
  ],
  pr: 'Pri učenju nevronske mreže na označenih slikah se spremenijo uteži. Ko v pogovoru pojasnite napačno razumljen izraz, se spremeni kontekst.',
  past: '»Klepetalnik se je iz mojega popravka naučil.«',
  rel: ['strojno-ucenje', 'kontekstno-okno', 'rag'],
  vir: 'P10; vaja P10–P11, »Popravek v pogovoru«'
},
{
  id: 'rag', p: 'p10', s: 'C', t: 'Iskanje pred generiranjem', aka: ['RAG'],
  d: 'Aplikacija za vprašanje poišče odlomke iz virov in jih doda v kontekst, nato model ob njih tvori odgovor.',
  r: [
    'RAG lahko izboljša utemeljenost, ne jamči pa ujemanja: model lahko najdeni odlomek razširi ali mu celo nasprotuje. Najdeni odlomek ne posodobi uteži modela.'
  ],
  pr: 'Učbenik navaja, da nekatere ptice pozimi odletijo; klepetalnik citira učbenik in zapiše, da odletijo vse. Primerjamo izvirnik in odgovor ter »vse« popravimo v »nekatere«.',
  past: 'Sklic na vir šteti za dokaz, da je trditev iz vira.',
  rel: ['izmisljanje', 'ucenje-inferenca', 'preverjanje-osnutka'],
  vir: 'P10, dodatek; vaja P10–P11, »Kaj pravzaprav piše v viru?«'
},
{
  id: 'izmisljanje', p: 'p10', s: 'D', t: 'Izmišljanje', aka: ['Halucinacija', 'Konfabulacija'],
  d: 'Tekoče zapisana trditev ali navedba, ki nima podlage v dejanskem viru, na primer izmišljena raziskava, opisana kot resnična.',
  r: [
    'Izmišljanje izhaja iz načina tvorjenja besedila: model izbira verjetna nadaljevanja, ne preverja dejstev. Ko model navede raziskavo, najprej preverimo obstoj vira, nato še, ali podatki podpirajo konkretni sklep in njegov obseg.',
    'Odmeven primer je ameriška sodna zadeva Mata v. Avianca (2023), v kateri je vloga navajala šest izmišljenih sodnih odločb.'
  ],
  pr: 'Model navede članek in mu pripiše sklep o vseh učencih. Odpremo navedeni odlomek in preverimo vzorec, nalogo in izmerjeni izid.',
  past: '»Dva odgovora modela navajata enak sklep, torej imamo dve neodvisni potrditvi.«',
  rel: ['verjetnost-naslednjega', 'rag', 'preverjanje-osnutka', 'pristranskost'],
  vir: 'P10, 1. del, sklop 02'
},
{
  id: 'pristranskost', p: 'p10', s: 'D', t: 'Pristranskost', aka: ['Bias'],
  d: 'Sistematično izkrivljanje v izhodih sistema UI, ki lahko utrjuje stereotipe ali izključuje skupine ljudi.',
  r: [
    'Gradivo presojamo glede na učni cilj. Pri slikah preverimo tudi besedilo poziva in poskusimo z raznolikimi prikazi. Iz enega nabora izhodov ne moremo zanesljivo določiti sestave učnih podatkov.'
  ],
  pr: 'Na vseh slikah GUI za pogovor o poklicih negovalno delo opravljajo le ženske, inženirsko le moški. Nabor utrjuje stereotip; pripravimo raznolike prikaze v obeh poklicih.',
  past: 'Iz osmih slik sklepati, da v učnih podatkih ni nobenega primera določene skupine.',
  rel: ['ucni-podatki', 'izmisljanje', 'gui'],
  vir: 'P10, 1. del, sklop 02; vaja P10–P11, »Kdo vodi poskus?«'
},
{
  id: 'detektorji-ui', p: 'p10', s: 'D', t: 'Detektorji besedila UI',
  d: 'Orodja, ki ocenjujejo, ali je besedilo ustvaril sistem UI; raziskave kažejo, da niso ne natančna ne zanesljiva (Weber-Wulff idr., 2023).',
  r: [
    'Ocena detektorja ne zadošča za sklep o kršitvi in ni delež povedi, ki jih je napisala UI. Pogledamo postopek nastajanja dela (načrt, osnutke, vire) in avtorja povabimo, naj pojasni svoje odločitve.',
    'Učenec, ki pri pisanju uporablja dogovorjeno napovedovanje besed, je lahko napačno označen.'
  ],
  pr: 'Detektor označi učenčev spis kot verjetno ustvarjen z UI. Z učencem pregledamo osnutke in dovoljeno pomoč ter ga v dostopni obliki prosimo, naj pojasni, kako je razvil zamisel.',
  past: 'Kršitev potrditi, ker jo nakaže še drugo podobno orodje.',
  rel: ['oznacevanje-vsebin', 'ui-avtorstvo'],
  vir: 'P10, 1. del, sklop 02; Weber-Wulff idr. (2023)'
},
{
  id: 'oznacevanje-vsebin', p: 'p10', s: 'D', t: 'Označevanje sintetičnih vsebin', aka: ['Vodni žig', 'Akt o UI'],
  d: 'Strojno berljivo označevanje vsebin, ustvarjenih z UI (npr. vodni žig), ki ga za ponudnike določenih sistemov predvideva 50. člen Akta EU o umetni inteligenci.',
  r: [
    'Vodni žig je del preglednosti, ne preverjanje avtorstva študentskega dela: odsotnost zaznanega žiga ne pomeni, da besedilo ni nastalo z UI, ocena detektorja pa ni zaznan žig. Podrobnosti uvajanja pri posameznih ponudnikih se spreminjajo, zato jih preverimo ob uporabi.'
  ],
  pr: 'Slika, ustvarjena z orodjem, ki vgrajuje nevidni vodni žig, je lahko prepoznana kot sintetična; fotografija istega prizora, posneta s telefonom, ne.',
  past: 'Rezultat detektorja obravnavati kot zaznan vodni žig.',
  rel: ['detektorji-ui', 'ui-avtorstvo'],
  vir: 'P10, 1. del, sklop 02'
},
{
  id: 'pet-sestavin-poziva', p: 'p10', s: 'E', t: 'Pet sestavin poziva',
  d: 'Poziv gradimo iz vloge, naloge, konteksta, primera ter oblike z omejitvami.',
  r: [
    'Pred pisanjem določimo učni cilj in pomen, ki ga mora prilagoditev ohraniti. Opišemo le potrebne značilnosti izmišljenega primera, ne osebnih podatkov učenca.'
  ],
  pr: 'Vloga: »Si učitelj matematike.« Naloga: »Izdelaj vajo za izbiro večjega od dveh števil do 20.« Kontekst: »Učenec bere števila in upravlja s tipkovnico.« Primer: »Pri 8 in 12 je pravilna izbira 12; ob izbiri 8 vprašaj, katero število pride pri štetju pozneje.« Oblika: »Ena stran HTML v slovenščini, gumbi vsaj 44 × 44 px, kontrast vsaj 4,5 : 1, viden fokus, brez vlečenja in časovne omejitve.«',
  past: 'Poziv »Naredi vajo za učenca z OPP« brez cilja, konteksta in oblike.',
  rel: ['zgled-v-pozivu', 'osebni-podatki-poziv', 'dostopna-aplikacija'],
  vir: 'P10, 2. del, sklop 01'
},
{
  id: 'zgled-v-pozivu', p: 'p10', s: 'E', t: 'Zgled v pozivu',
  d: 'Strategija pozivanja, pri kateri pokažemo dokončan primer želene oblike in zahtevamo nov izdelek po istem vzorcu.',
  r: [
    'Strategijo izberemo glede na težavo v dosedanjem odzivu: če je oblika nedosledna, pomaga zgled; če manjka podatek, dopolnimo kontekst; če je pomen spremenjen, opišemo, kaj mora ostati enako.'
  ],
  pr: 'Kartice za besedišče imajo vsakič drugačno obliko. Za tri besede pokažemo dokončano kartico in zahtevamo kartico za novo besedo po istem vzorcu.',
  past: 'Ob nedosledni obliki le ponoviti isto zahtevo.',
  rel: ['pet-sestavin-poziva', 'kontekstno-okno'],
  vir: 'P10, 2. del, strategije pozivanja'
},
{
  id: 'osebni-podatki-poziv', p: 'p10', s: 'E', t: 'Osebni podatki v pozivu',
  d: 'V poziv vnesemo le podatke, ki jih naloga res potrebuje, in raje opišemo izmišljeno situacijo; podatki o zdravju in posebnih potrebah sodijo med posebne vrste osebnih podatkov.',
  r: [
    'Osebni podatek je vsaka informacija v zvezi z določljivo osebo (GDPR, 4. člen); obdelava naj bo omejena na nujno (načelo najmanjšega obsega, 5. člen); podatki o zdravju so posebne vrste podatkov (9. člen). Tudi kombinacija na videz nevtralnih podatkov (šola, redek dogodek) lahko osebo razkrije.',
    'Preverimo nastavitve zasebnosti in pogoje orodja ter pravila ustanove; za starost uporabnikov veljajo pogoji orodij in ZVOP-2.'
  ],
  pr: 'Namesto »Luka Novak, 6. b, OŠ X, z avtizmom« zapišemo: »Izmišljen učenec bere kratke povedi, pozna simbole in izbira s tipkovnico.«',
  past: 'Ime nadomestiti z začetnico in dodati celotno poročilo o obravnavi.',
  rel: ['pet-sestavin-poziva', 'upodobljena-oseba', 'pismenost-ui'],
  vir: 'P10, 2. del, sklop 01'
},
{
  id: 'preverjanje-osnutka', p: 'p10', s: 'E', t: 'Preverjanje osnutka GUI',
  d: 'Pred uporabo preverimo, ali osnutek ohrani pomen, pogoje in učni cilj, ali je ključ pravilen ter ali so odzivi in vmesnik dostopni.',
  r: [
    'Pri poenostavitvi se pogosto izgubi pogoj ali obseg trditve. Popravek ohrani pomen v preprostejši obliki; ne odstranimo podatka, ki je del učnega cilja.'
  ],
  pr: 'Izvirnik: »Danes ne dežuje. Kje imamo šport?« (igrišče). GUI predlaga »Danes dežuje« z rešitvijo igrišče: ključ ne ustreza dogovoru. Pri besedilu o vodi popravek ohrani obe trditvi: »Voda izhlapeva tudi pri sobni temperaturi. Če jo segrejemo, izhlapeva hitreje.«',
  past: 'Preveriti le slovnico in videz osnutka.',
  rel: ['izmisljanje', 'rag', 'gui', 'preizkus-aplikacije'],
  vir: 'P10, 2. del; vaja »Kje imamo danes šport?«'
},
{
  id: 'ucne-strategije', p: 'p10', s: 'F', t: 'Učinkovite učne strategije', aka: ['Samotestiranje', 'Razporejanje', 'Prepletanje', 'Dunlosky'],
  d: 'Pregled raziskav (Dunlosky idr., 2013) med strategijami z visoko uporabnostjo uvršča samotestiranje (priklic iz spomina) in razporejeno učenje, prepletanje vrst nalog pa z zmerno.',
  r: [
    '**Samotestiranje**: odgovorim brez zapiskov, nato preverim. **Razporejanje**: učenje razdelim na več srečanj. **Prepletanje**: izmenjujem različne vrste nalog. Branje rešitve pred lastnim poskusom ni priklic.',
    'Z GUI jih lahko podpremo: GUI postavi vprašanje, počaka na lasten odgovor, šele nato da namig in pozneje nov primer.'
  ],
  pr: 'V ponedeljek, sredo in petek izmenjujem naloge obeh vrst; pri vsaki najprej odgovorim brez zapiskov, nato preverim razloge.',
  past: 'Večkratno branje zapiskov šteti za samotestiranje.',
  rel: ['sokratov-mentor', 'uspeh-ob-pomoci'],
  vir: 'P10, 2. del, sklop 03; Dunlosky idr. (2013)'
},
{
  id: 'uspeh-ob-pomoci', p: 'p10', s: 'F', t: 'Uspeh ob pomoči ni samostojno znanje',
  d: 'Boljši rezultat med vadbo z GUI se ne prenese nujno na samostojni preizkus; uspeh ob pomoči še ne potrjuje boljšega učenja.',
  r: [
    'V raziskavi Bastanija in sodelavcev (2025, PNAS) so dijaki z običajnim klepetalnikom (GPT Base) dosegli boljši rezultat pri vajah, pri samostojnem preizkusu brez UI pa slabšega (za približno 17 %) od skupine brez UI. Različica, ki je dajala le namige in ne celotnih rešitev (GPT Tutor), je negativni učinek na samostojni preizkus večinoma ublažila.',
    'Pri vaji naj učenec najprej poskusi sam; če obstane, dobi en namig, dovolj časa in možnost popravka. Pozneje preverimo nov primer brez vsebinske pomoči, ob ohranjenem dostopu.'
  ],
  pr: 'Po vodeni vaji pripravimo nov primer brez vsebinskih namigov in ohranimo učenčev običajni način dostopa, na primer tipkovnico.',
  past: 'Kot dokaz samostojnosti uporabiti zadnji pravilni odgovor po prikazu rešitve.',
  rel: ['ucne-strategije', 'sokratov-mentor', 'dostop-vsebinska-pomoc', 'dokaz-ucenja'],
  vir: 'P10, 2. del, sklop 03; Bastani idr. (2025)'
},
{
  id: 'sokratov-mentor', p: 'p10', s: 'F', t: 'Sokratov mentor',
  d: 'Poziv, s katerim GUI nastopi kot mentor, ki ne da rešitve, temveč postavlja vprašanja, čaka na lasten odgovor in ponudi en namig naenkrat.',
  r: [
    'Namen je ohraniti miselni korak pri učencu ali študentu. Takšen poziv »te pusti misliti«; preverimo, ali res ne razkrije rešitve prezgodaj.'
  ],
  pr: '»Postavi mi eno vprašanje o nadzorovanem učenju. Počakaj na moj odgovor. Če je napačen, mi daj en namig, ne rešitve.«',
  past: 'Uporabiti GUI tako, da namesto nas opravi miselno delo, ki ga želimo vaditi.',
  rel: ['ucne-strategije', 'uspeh-ob-pomoci', 'stopnjevanje-namigov'],
  vir: 'P10, 2. del, sklop 03'
},
{
  id: 'dostopna-aplikacija', p: 'p10', s: 'G', t: 'Dostopna mini aplikacija za učence z OPP',
  d: 'Aplikacija, ki jo pripravimo s pozivom GUI in vnaprej določenimi merili dostopnosti ter jo preizkusimo z učencem.',
  r: [
    'Merila iz predavanja: gumbi vsaj 44 × 44 px, kontrast besedila vsaj 4,5 : 1, viden fokus, upravljanje s tipkovnico (Tab, Enter), izbirno branje na glas, ročno nadaljevanje, brez vlečenja, utripanja in časovne omejitve, pomen neodvisen od barve.',
    'Izmerjene lastnosti presojamo glede na merila: večja površina ne odtehta prenizkega kontrasta. Izpolnjena merila nato dopolni preizkus izbire in popravka z učenčevim načinom upravljanja.'
  ],
  pr: 'Urnik »branje, malica, risanje«: učenka izbere opravilo takoj po malici. Pozna besede in simbole, zmore tipkovnico, vlečenje kartic ji je težko.',
  past: 'Uporabnost potrditi s posnetkom zaslona.',
  rel: ['pet-sestavin-poziva', 'preizkus-aplikacije', 'velikost-cilja', 'kontrast-besedila'],
  vir: 'P10, 2. del, sklop 04'
},
{
  id: 'preizkus-aplikacije', p: 'p10', s: 'G', t: 'Preizkus delovanja in preverjanje znanja',
  d: 'Pri aplikaciji ločimo preizkus delovanja (ključ, zaporedje, dostopnost) od preverjanja učenčevega samostojnega znanja ter določimo popravek in ponovni preizkus.',
  r: [
    'Na skici preverimo ključ in zaporedje gumbov; v delujoči aplikaciji izmerimo kontrast in velikost ter preizkusimo tipkovnico in branje na glas. Z učenko zabeležimo prvo izbiro, pomoč, popravek in njeno mnenje. Če opazimo napako, jo popravimo z dopolnitvijo poziva in preverimo, ali je odpravljena.'
  ],
  pr: 'Ob napačni izbiri se novi par odpre, preden učenka uporabi namig. Dopolnitev poziva: »Po napačni izbiri ohrani prikazani par in namig. Nov par odpri šele ob pritisku na gumb Naprej.«',
  past: 'Delovanje aplikacije šteti za dokaz, da se je učenec naučil.',
  rel: ['dostopna-aplikacija', 'preverjanje-osnutka', 'dokaz-ucenja', 'funkcija-dostop-dosezek'],
  vir: 'P10, 2. del, sklop 04; vaja »Od poziva do preizkusa učnega urnika«'
}
);
