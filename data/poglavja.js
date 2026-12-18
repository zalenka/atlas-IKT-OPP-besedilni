/* Poglavja (predavanja) in skupine pojmov.
   Pojme dodajajo datoteke p01.js … p10.js, poti in učne primere pa poti.js.
   Oznaka skupine (A, B, …) je del kode pojma, npr. P06-E1. */
window.ATLAS = {
  poglavja: [
    {
      id: 'p01', oznaka: 'P01', naslov: 'IKT: delovanje, dostop in učni cilj',
      opis: 'Uvodno predavanje loči tri vprašanja: kaj tehnologija naredi s podatki, ali jo učenec lahko zazna in upravlja ter kaj z njo pokaže o svojem znanju. Strokovni okviri dobijo prvo, zelo kratko predstavitev.',
      cilji: ['Razložiti osnovne funkcije IKT.', 'Ločiti tehnično delovanje, dostop in učni dosežek.', 'Utemeljiti prilagoditev upravljanja, ki ohrani učni cilj.', 'Prepoznati namen okvirov DigComp, DigCompEdu in TPACK.'],
      vodic: { datoteka: 'gradiva/P01_interaktivno_gradivo.html', naslov: 'P01 · interaktivno gradivo' },
      skupine: [
        { id: 'A', naslov: 'Kaj so IKT' },
        { id: 'B', naslov: 'Od vhoda do izhoda' },
        { id: 'C', naslov: 'Tri ravni presoje' },
        { id: 'D', naslov: 'Dostop pri učni nalogi' },
        { id: 'E', naslov: 'Strokovni okviri' }
      ]
    },
    {
      id: 'p02', oznaka: 'P02', naslov: 'IKT in delovanje digitalne tehnologije',
      opis: 'Sledimo poti podatka od dejanja do zaznavnega rezultata. Ob tem ločimo namero, zaznani dogodek in programski odziv, datoteko in format, delovni pomnilnik in shrambo ter postopek »detektiva digitalne poti«.',
      cilji: ['Opisati pot dejanja z vhodom, obdelavo, izhodom, shrambo in omrežjem.', 'Ločiti opažanje od razlage in oblikovati dve preverljivi domnevi.', 'Načrtovati en nadzorovan preizkus in izid previdno razložiti.', 'Pojasniti razliko med preimenovanjem in pretvorbo ter med besedilom in sliko besedila.'],
      vodic: { datoteka: 'gradiva/P02_vodic.html', naslov: 'P02 · interaktivni vodič' },
      skupine: [
        { id: 'A', naslov: 'Od podatka do pomena' },
        { id: 'B', naslov: 'Sledimo enemu dejanju' },
        { id: 'C', naslov: 'Datoteke in formati' },
        { id: 'D', naslov: 'Shramba, oblak in omrežje' },
        { id: 'E', naslov: 'Detektiv digitalne poti' },
        { id: 'F', naslov: 'Poglobitve A1–A4' }
      ]
    },
    {
      id: 'p03', oznaka: 'P03', naslov: 'Digitalne kompetence in načrtovanje pouka',
      opis: 'Od vprašanja »Ali naprava deluje?« do vprašanja »Kaj učenec razume in o čem odloča?«. Predavanje poveže DigComp 3.0, DigCompEdu in TPACK z načrtovanjem cilja, učenčevega dejanja, dostopa in dokaza.',
      cilji: ['Ločiti učenčevo digitalno kompetenco, učiteljevo pedagoško delo in preplet vsebine, pedagogike ter tehnologije.', 'Razlikovati dostop od vsebinske pomoči in načrtovati umikanje pomoči.', 'Uskladiti cilj, učenčevo dejanje, dostop in dokaz učenja v načrtovalni karti.'],
      vodic: { datoteka: 'gradiva/P03_razsirjeni_vodic.html', naslov: 'P03 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Digitalna kompetenca' },
        { id: 'B', naslov: 'Trije okviri' },
        { id: 'C', naslov: 'Vloge tehnologije in opora' },
        { id: 'D', naslov: 'Od cilja do dokaza' }
      ]
    },
    {
      id: 'p04', oznaka: 'P04', naslov: 'Digitalni viri, avtorske pravice in odprte licence',
      opis: 'Od vprašanja »Kje najdem sliko?« do utemeljene odločitve »Kaj smem z njo narediti in pod katerimi pogoji?«. Rdeča nit je Lukov slikovni seznam z elementi A–F, ki nimajo istega izvora ne istih pogojev.',
      cilji: ['Razlikovati idejo, avtorsko delo, avtorja, imetnika pravic in primerek.', 'Za konkretno uporabo vira poiskati podlago in navesti pogoje, ki odločajo.', 'Primerjati uporabo pri pouku, v varnem elektronskem okolju in na javnem spletu.', 'Razločiti dostopni format, vsebinsko predelavo in zbirko ločenih del.', 'Prebrati licenco, sestaviti navedbo TASL ter dokumentirati izvor in spremembe.'],
      vodic: { datoteka: 'gradiva/P04_razsirjeni_vodic.html', naslov: 'P04 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Avtorsko delo in avtor' },
        { id: 'B', naslov: 'Pravice in primerek' },
        { id: 'C', naslov: 'Poti do dovoljene uporabe' },
        { id: 'D', naslov: 'Pouk, e-učilnica in javni splet' },
        { id: 'E', naslov: 'Dostopni format' },
        { id: 'F', naslov: 'Licence Creative Commons' },
        { id: 'G', naslov: 'Iskanje, navajanje in evidenca' }
      ]
    },
    {
      id: 'p05', oznaka: 'P05', naslov: 'Kako se učimo iz besed, slik in zvoka',
      opis: 'Kognitivna teorija večpredstavnostnega učenja pojasni, zakaj ista vsebina v različni predstavitvi različno obremeni učenca. Ob Lukovem videu s šestimi ovirami spoznamo Mayerjeva načela in njihove meje pri učencih s posebnimi potrebami.',
      cilji: ['S CTML razložiti izbiranje, organizacijo in integracijo besednih ter slikovnih informacij.', 'Ločiti vrste miselnega dela ter podporo prilagoditi predznanju in funkcionalnemu dostopu.', 'Za konkretno oviro izbrati Mayerjevo načelo in pojasniti meje njegove uporabe.', 'Prenoviti večpredstavno razlago ob ohranjenem cilju, dostopnosti in učenčevem nadzoru.', 'Načrtovati generativno nalogo, povratno informacijo in dokaz prenosa.'],
      vodic: { datoteka: 'gradiva/P05_razsirjeni_vodic.html', naslov: 'P05 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Teorija večpredstavnostnega učenja' },
        { id: 'B', naslov: 'Miselno delo in obremenitev' },
        { id: 'C', naslov: 'Zmanjševanje odvečne obdelave' },
        { id: 'D', naslov: 'Obvladovanje bistvene obdelave' },
        { id: 'E', naslov: 'Spodbujanje generativne obdelave' },
        { id: 'F', naslov: 'Od klika do dokaza' }
      ]
    },
    {
      id: 'p06', oznaka: 'P06', naslov: 'Dostopna in vključujoča učna gradiva',
      opis: 'Luka v e-nalogi dobi 0 od 3 točk, na listu pa s kazanjem odgovori pravilno. Predavanje loči načrtovanje za razlike (UDL), dostopnost gradiva (WCAG) in individualno podporo ter poveže oviro, merilo, popravek in dokaz.',
      cilji: ['Razlikovati UDL, dostopnost gradiva in individualno podporo ter pojasniti njihove povezave.', 'Oviro povezati z merilom WCAG oziroma načelom UDL in predlagati smiseln popravek.', 'Presoditi, ali prilagoditev ohrani učni cilj in ne razkrije rešitve.', 'Načrtovati tehnični pregled, ročni preizkus in preizkus z učencem ter opredeliti meje ugotovitev.'],
      vodic: { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · razširjeni vodič' },
      gradiva: [
        { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · razširjeni vodič' },
        { datoteka: 'gradiva/P06_laboratorij_dostopno_e_gradivo.html', naslov: 'Dostopno e-gradivo · učni laboratorij' }
      ],
      skupine: [
        { id: 'A', naslov: 'Ovira in rezultat' },
        { id: 'B', naslov: 'UDL, dostopnost in individualna podpora' },
        { id: 'C', naslov: 'WCAG 2.2' },
        { id: 'D', naslov: 'Struktura in besedilna alternativa' },
        { id: 'E', naslov: 'Kontrast in barva' },
        { id: 'F', naslov: 'Upravljanje naloge' },
        { id: 'G', naslov: 'Preverjanje dostopnosti' },
        { id: 'H', naslov: 'Poglobitev: povečava, dokumenti, predpisi' }
      ]
    },
    {
      id: 'p07', oznaka: 'P07', naslov: 'Digitalna interaktivnost in povratne informacije',
      opis: 'Luka po treh izbirah dobi točko. Ali zna pojasniti pomen prečrtanega zvočnika? Predavanje razgradi odzivno nalogo na dogodek, stanje, pravilo in odziv, uvede ICAP ter pokaže, kako povratna informacija usmeri naslednji korak.',
      cilji: ['Opisati dogodek, stanje, pravilo in odziv v konkretni nalogi.', 'Presoditi, kaj učenec miselno počne in kaj o tem pove njegov izdelek.', 'Ločiti podatke o uporabi od dokazov razumevanja ter navesti omejitve sklepanja.', 'Oblikovati dostopen odziv na napako z razlogom in naslednjim korakom.', 'Načrtovati stopnje pomoči, ponovni poskus in nov primer za preverjanje uporabe.'],
      vodic: { datoteka: 'gradiva/P07_razsirjeni_vodic.html', naslov: 'P07 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Kako deluje odzivna naloga' },
        { id: 'B', naslov: 'Miselno vključevanje' },
        { id: 'C', naslov: 'Podatki o uporabi' },
        { id: 'D', naslov: 'Povratna informacija' },
        { id: 'E', naslov: 'Namig, ponovni poskus in prenos' }
      ]
    },
    {
      id: 'p08', oznaka: 'P08', naslov: 'Dostopen zvok, video in animacija',
      opis: 'Podnapis [pisk] Maji pove, da se je zaslišal zvok. Tim pa še vedno ne ve, kateri gumb je treba pritisniti, če ga video samo pokaže. Predavanje loči ovire po kanalih, alternative po namenu ter dostop od učenja.',
      cilji: ['Izbrati med videom, animacijo in zaporedjem slik glede na učni cilj.', 'Razlikovati podnapise, prepis, opisni prepis in zvočni opis.', 'Na konkretnem primeru utemeljiti, kaj mora vključiti dostopna alternativa.', 'Prepoznati izgubo informacije pri zajemu, obdelavi, izvozu ali predvajanju.', 'Pripraviti zgodboris in zapis preizkusa, ki loči načrt od opažanja ter dostop od učenja.'],
      vodic: { datoteka: 'gradiva/P08_razsirjeni_vodic.html', naslov: 'P08 · razširjeni vodič' },
      skupine: [
        { id: 'A', naslov: 'Kanal in pomen' },
        { id: 'B', naslov: 'Zajem in zapis' },
        { id: 'C', naslov: 'Razlaga v času' },
        { id: 'D', naslov: 'Besedilne in zvočne alternative' },
        { id: 'E', naslov: 'Datoteka in predvajalnik' },
        { id: 'F', naslov: 'Preizkus in zgodboris' }
      ]
    },
    {
      id: 'p09', oznaka: 'P09', naslov: 'Podporna tehnologija',
      opis: 'Podporna tehnologija z vidika uporabe: kdo jo uporablja, za katero dejavnost, kaj nastavimo in kako preverimo učinek. Od pritiska stikala do ukaza, pretvorbe besedila in govora, pregledovanje ter preizkus z učencem po SETT.',
      cilji: ['Pojasniti podporno tehnologijo kot sistem pripomočka, nastavitev in storitev.', 'Pri izbranem koraku prepoznati oviro in poiskati člen verige dostopa, ki jo povzroča.', 'Primerjati načine izbire in pregledovanja ter izračunati pot do cilja.', 'Z okvirom SETT načrtovati preizkus in iz podatkov oblikovati omejen sklep.'],
      vodic: { datoteka: 'gradiva/P09_dostopna_vaja.html', naslov: 'P09 · dostopna vaja' },
      gradiva: [
        { datoteka: 'gradiva/P09_dostopna_vaja.html', naslov: 'P09 · dostopna vaja' },
        { datoteka: 'gradiva/P09_podporna_tehnologija_v_praksi.html', naslov: 'Podporna tehnologija v praksi · aplikacija z zgodbami' },
        { datoteka: 'gradiva/P09_simulator_stikala.html', naslov: 'Simulator stikala in gradivo za postaje' },
        { datoteka: 'gradiva/P09_studijska_literatura.html', naslov: 'Študijska literatura: podporna tehnologija' }
      ],
      skupine: [
        { id: 'A', naslov: 'Podpora kot sistem' },
        { id: 'B', naslov: 'Od pritiska do ukaza' },
        { id: 'C', naslov: 'Branje in pisanje: pretvorbe' },
        { id: 'D', naslov: 'Izbira in pregledovanje' },
        { id: 'E', naslov: 'Sporazumevanje' },
        { id: 'F', naslov: 'Izbor in preizkus podpore' }
      ]
    },
    {
      id: 'p10', oznaka: 'P10', naslov: 'Umetna inteligenca v izobraževanju',
      opis: 'Predavanje v dveh delih (P10–P11). Prvi del pojasni, kako UI deluje, kje se zmoti in kaj prinaša šoli. Drugi del obravnava pozive in zasebnost, GUI pri delu učitelja SRP, učenje z GUI in izdelavo dostopne aplikacije za učence z OPP.',
      cilji: ['Pojasniti sistem UI, strojno učenje in tri načine učenja ter prepoznati pretirano prilagajanje.', 'Opisati, kako jezikovni model z žetoni in verjetnostmi tvori besedilo, in razložiti izmišljanje ter pristranskost.', 'Sestaviti poziv s petimi sestavinami brez nepotrebnih osebnih podatkov in preveriti, ali osnutek ohrani pomen.', 'Ločiti uspeh ob pomoči GUI od samostojnega znanja in načrtovati učenje z učinkovitimi strategijami.', 'Načrtovati dostopno mini aplikacijo in jo preizkusiti z učencem.'],
      vodic: { datoteka: 'gradiva/P10_P11_dostopna_vaja.html', naslov: 'P10–P11 · vaja za izpit' },
      skupine: [
        { id: 'A', naslov: 'Kaj je umetna inteligenca' },
        { id: 'B', naslov: 'Strojno učenje' },
        { id: 'C', naslov: 'Generativna UI in jezikovni model' },
        { id: 'D', naslov: 'Omejitve in tveganja' },
        { id: 'E', naslov: 'Pozivi in zasebnost' },
        { id: 'F', naslov: 'Učenje z GUI' },
        { id: 'G', naslov: 'Aplikacija za učence z OPP' }
      ]
    }
  ],
  pojmi: [],
  poti: [],
  primeri: []
};
