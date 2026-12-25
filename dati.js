/* Contenuti della guida. Niente numeri di polizza, codici di prenotazione o passaporti: il sito è pubblico.
   I codici e le polizze stanno cifrati in riservato.js: si scrivono in riservato/riservato.json, fuori da questa cartella. */

const LUOGHI = {
  palazzo: { segno: 'tempio',
    nome: 'Grand Palace', sotto: 'e il Buddha di smeraldo', th: 'พระบรมมหาราชวัง', zona: 'Bangkok', foto: 'palazzo', giorno: 29,
    maps: 'Grand Palace Bangkok', come: 'walking',
    cosa: 'Il palazzo dei re del Siam e, dentro le stesse mura, il tempio più importante del paese.',
    testo: [
      'Nel 1782 Rama I spostò la capitale sulla riva est del fiume e il 6 maggio cominciò a costruire qui. Voleva ripetere Ayutthaya, distrutta dai birmani quindici anni prima: mura bianche merlate, cortili uno dentro l’altro, il tempio di corte accanto al trono. Dentro ci sono più di cento edifici su un’area grande come trenta campi da calcio. I re non ci abitano più, ma le cerimonie di stato si fanno ancora qui.',
      'Si entra dal lato del tempio, il Wat Phra Kaew, ed è un bene: è la parte che riempie gli occhi. Colonne coperte di specchietti colorati, tetti di maioliche blu, gialle e arancio, centinaia di campanelle che suonano con il vento. Poi si passa ai cortili del palazzo, molto più sobri.'
    ],
    cercalo: [
      ['La statua è piccola', 'Il Buddha di smeraldo è alto solo 66 centimetri, sta in cima a un altare altissimo, ed è di giada. A dicembre dovrebbe portare l’abito della stagione fresca: una rete d’oro sulle spalle. Glielo cambia il re, tre volte l’anno.'],
      ['I giganti alle porte', 'Dodici guardiani alti circa cinque metri sorvegliano gli ingressi. Sono i demoni del Ramakien, il poema nazionale: ognuno ha un nome, un colore di pelle e una corona diversa.'],
      ['Il fumetto lungo 178 scene', 'Nel portico che gira attorno al tempio è dipinta tutta la storia del Ramakien. Si legge in senso orario partendo dal lato nord. Cercate Hanuman, la scimmia bianca: ne combina una in quasi ogni scena.'],
      ['Le 112 aquile d’oro', 'Alla base del tempio principale corre una fila di Garuda, metà uomo e metà uccello, che stringono due serpenti.'],
      ['L’occidentale col cappello thai', 'La sala del trono Chakri, del 1882, ha il corpo di un palazzo europeo e tre guglie siamesi sul tetto. A Bangkok la prendono in giro da allora.']
    ],
    foto2: [['guardiano', 'Uno dei demoni di guardia. Il verde è Thotsakan, il cattivo della storia.'], ['palazzo-2', 'I padiglioni dorati davanti alla sala del trono.']],
    numero: ['66 cm', 'L’altezza della statua più venerata della Thailandia'],
    sapere: 'La statua riapparve nel 1434 a Chiang Rai, nel Nord. La leggenda dice che era coperta di stucco, che lo stucco si scheggiò sul naso e che sotto brillava il verde. Passò per Lampang, Chiang Mai e Vientiane, finché nel 1779 il futuro Rama I la riportò come bottino di guerra.',
    attenti: [
      ['Vestiti', 'Niente canottiere, pantaloncini, pantaloni strappati o aderenti. Pantaloni lunghi e maglietta vanno bene, e controllano davvero.'],
      ['“Oggi è chiuso”', 'Se qualcuno per strada ve lo dice, è la truffa più vecchia di Bangkok: vuole portarvi in tuk-tuk nei negozi degli amici. Andate fino al cancello.'],
      ['Guide', 'Prendetele solo alla biglietteria, non fuori.']
    ],
    quando: 'Alle 8:30 in punto. Dalle 10 arrivano i pullman e il caldo.',
    pratico: [['Orari', 'Biglietteria 8:30-15:30. Il 29 dicembre il calendario ufficiale lo dà aperto tutto il giorno.'], ['Prezzo', '500 baht'], ['Tempo', 'Due ore'], ['Scarpe', 'Si tolgono per entrare dal Buddha di smeraldo, e lì niente foto'], ['Controllato', '19 dicembre 2026, sito del palazzo. Riguardate la sera prima.']],
    link: ['Calendario ufficiale', 'https://www.royalgrandpalace.th/en/schedules'],
    insomma: 'È affollato e caldo, e va visto lo stesso. Se siete stanchi tagliate i cortili del palazzo, mai il portico con le 178 scene.'
  },

  watpho: { segno: 'tempio',
    nome: 'Wat Pho', sotto: 'il Buddha sdraiato', th: 'วัดโพธิ์', zona: 'Bangkok', foto: 'watpho', giorno: 29,
    maps: 'Wat Pho Bangkok', come: 'walking',
    cosa: 'Un Buddha d’oro lungo 46 metri, quattro torri per quattro re e la scuola dove si studia il massaggio thailandese.',
    testo: [
      'Il Buddha riempie l’edificio come una nave in un hangar: 46 metri di lunghezza e 15 di altezza, in mattoni, stucco e oro. Lo fece costruire Rama III nel 1832. È sdraiato perché sta per morire e passare nel nirvana, e per questo sorride.',
      'Quasi tutti guardano il Buddha e se ne vanno. Il resto del complesso è più grande e molto più calmo: cortili con guglie di ceramica, gallerie con quasi quattrocento Buddha dorati, gatti che dormono all’ombra. Rama III fece scolpire sulle pareti tutto quello che si sapeva allora di medicina, poesia e astrologia, perché chiunque potesse leggerlo. L’UNESCO lo ha messo tra le memorie del mondo.'
    ],
    cercalo: [
      ['Le piante dei piedi', 'Sono in legno scuro intarsiato di madreperla, alte tre metri, divise in 108 riquadri. Sono i segni che permettono di riconoscere un Buddha: tigri, elefanti, fiori, barche.'],
      ['Il rumore di monete', 'Dietro la schiena ci sono 108 ciotole di bronzo. Si compra un sacchetto di monetine e se ne lascia cadere una in ogni ciotola, per fortuna.'],
      ['Quattro torri, quattro re', 'Le guglie alte 42 metri hanno colori diversi: verde per Rama I, bianca per Rama II, gialla per Rama III, blu per Rama IV.'],
      ['Gli stranieri di pietra', 'Alle porte ci sono statue cinesi col cilindro e la barba: sono europei visti da uno scultore cinese. Arrivarono come zavorra nelle navi che portavano riso in Cina e tornavano vuote.'],
      ['Le figure che fanno ginnastica', 'Nel giardino piccole statue si storcono in pose da contorsionista. Sono i vecchi esercizi dei maestri di massaggio contro il mal di schiena.']
    ],
    foto2: [['buddha-sdraiato', 'Dalla testa ai piedi sono 46 metri: dal fondo entra tutto nella foto.']],
    numero: ['108', 'I segni sulle piante dei piedi, e le ciotole per le monete'],
    sapere: 'La scuola di massaggio del tempio è quella da cui viene il massaggio thailandese che conoscete: i punti da premere sono incisi nel marmo dei padiglioni da duecento anni.',
    attenti: [
      ['Massaggio', 'Si fa dentro il tempio, vestiti, e può essere energico. “Bao bao” vuol dire “più piano”. Si prende il numero e si aspetta: lasciate il numero, poi girate i cortili.'],
      ['Vestiti', 'Spalle e ginocchia coperte, scarpe in mano dentro la sala del Buddha.']
    ],
    quando: 'Subito dopo il Grand Palace. Verso l’una si svuota, e al massaggio si aspetta meno.',
    pratico: [['Orari', 'Apre alle 8. Sulla chiusura le fonti non concordano: alcune dicono 17, altre 19:30.'], ['Prezzo', '300 baht. Massaggio di un’ora 420-520 baht.'], ['Tempo', 'Un’ora e mezza, più il massaggio'], ['A piedi', 'Dieci minuti dall’uscita del Grand Palace'], ['Controllato', '19 dicembre 2026, su più guide: il sito del tempio non rispondeva.']],
    insomma: 'Dei tre templi del giorno è quello dove si sta meglio. Il massaggio dopo due ore in piedi al palazzo è nel posto giusto.'
  },

  arun: { segno: 'tempio',
    nome: 'Wat Arun', sotto: 'il tempio dell’alba, al tramonto', th: 'วัดอรุณ', zona: 'Bangkok', foto: 'arun-notte', giorno: 29,
    maps: 'Wat Arun Bangkok', come: 'transit',
    cosa: 'Una torre sul fiume ricoperta di piatti cinesi rotti.',
    testo: [
      'Da lontano sembra pietra grigia. Da vicino è un mosaico di fiori fatti con piattini, tazze, conchiglie e cocci di porcellana, incastrati uno per uno nello stucco. La porcellana arrivava dalla Cina come zavorra delle navi, e qui invece di buttarla ci decorarono una torre.',
      'Il tempio esisteva già nel Seicento. La torre la cominciò Rama II e la finì suo figlio Rama III, nel 1851. Rappresenta il monte Meru, il centro del mondo per indù e buddhisti, e le quattro torri piccole attorno sono per il dio del vento. Il nome viene da Aruna, il dio indiano dell’alba.'
    ],
    cercalo: [
      ['Le tazze nel muro', 'Avvicinatevi alla torre: si riconoscono ancora i bordi dei piatti e i fondi delle tazzine.'],
      ['Chi regge la torre', 'A ogni livello file di demoni e scimmie la tengono su con le braccia alzate. Più sopra, il dio Indra cavalca Erawan, l’elefante a tre teste che dà il nome alle cascate di domani.'],
      ['Due guardiani', 'All’ingresso della sala di preghiera ci sono due giganti: quello verde è Thotsakan, quello bianco è Sahatsadecha. Li avete già visti al Grand Palace.'],
      ['In cima', 'Un tridente con sette punte, l’arma di Shiva.']
    ],
    foto2: [['arun', 'Così si accende quando fa buio.'], ['arun-vicolo', 'I vicoli di Tha Tien, sulla riva di fronte.']],
    numero: ['5 baht', 'Il traghetto per attraversare il fiume: il viaggio più bello della giornata costa quindici centesimi'],
    sapere: 'Nessuno si mette d’accordo su quanto sia alta la torre: nelle fonti si va da 66 a 86 metri.',
    attenti: [
      ['Il tramonto è alle spalle', 'Il sole scende dietro il tempio. Quindi visitatelo prima, poi riattraversate: la vista è dalla riva di Tha Tien.'],
      ['I gradini', 'Sono ripidissimi. Su quanto si possa salire le fonti non concordano: si vede lì.'],
      ['Foto in costume', 'Vedrete decine di persone in abito tradizionale. Si noleggia fuori dal tempio, ed è del tutto normale.']
    ],
    quando: 'Arrivate alle 16:30, riprendete il traghetto alle 17:30. Il sole tramonta verso le 18, e poco dopo la torre si illumina.',
    pratico: [['Orari', '8-18, ultimo ingresso verso le 17:30'], ['Prezzo', '200 baht, contanti'], ['Tempo', 'Tre quarti d’ora'], ['Come si arriva', 'Traghetto dal molo di Tha Tien, dietro il Wat Pho. Parte di continuo.'], ['Controllato', '19 dicembre 2026, su più guide']],
    insomma: 'Il posto giusto per il tramonto è davanti, non dentro. I bar sui tetti di Tha Tien hanno la vista migliore e si riempiono: andateci appena scesi dal traghetto.'
  },

  yaowarat: { segno: 'cibo',
    nome: 'Yaowarat', sotto: 'la Chinatown di Bangkok', th: 'เยาวราช', zona: 'Bangkok', foto: 'yaowarat', giorno: 29,
    maps: 'Yaowarat Road Bangkok', come: 'transit',
    cosa: 'Di giorno vende oro, di sera diventa la strada dove si mangia meglio in città.',
    testo: [
      'Quando Rama I volle costruire il suo palazzo, il terreno era già occupato: ci viveva la comunità cinese. Nel 1782 la spostarono qui, poco più a sud, e qui è rimasta. Yaowarat Road fu aperta un secolo dopo e fa una curva che i cinesi leggono come il corpo di un drago: porta fortuna, e infatti è piena di oreficerie.',
      'Verso le sei le serrande dell’oro scendono e sui marciapiedi compaiono fornelli, bombole e sgabelli di plastica. Si mangia a tappe: un piatto, due passi, un altro piatto. Nessuno si siede a un tavolo per tutta la cena.'
    ],
    cercalo: [
      ['Le insegne in verticale', 'Rosso e oro, in cinese e in thailandese. Sono quasi tutte di gioiellerie.'],
      ['Soi Phadung Dao', 'Il vicolo del pesce alla griglia, all’angolo con la via principale. È il più fotografato e il più caro.'],
      ['Sampeng Lane', 'Il mercato vecchio, parallelo alla strada grande: largo due metri, ci passano anche i motorini. Di sera è chiuso.'],
      ['Un Buddha di cinque tonnellate', 'Al Wat Traimit, in fondo alla strada, c’è un Buddha d’oro massiccio da 5 tonnellate e mezza. Nessuno lo sapeva: era coperto di gesso, e nel 1955 cadde durante uno spostamento. La sera è chiuso.']
    ],
    foto2: [['cuoco', 'Il wok sulla fiamma viva: quel sapore affumicato qui ha un nome, wok hei.'], ['yaowarat-2', 'Dopo le 19 trovare uno sgabello è parte della serata.']],
    mangiare: [
      ['Nai Ek Roll Noodle', 'ก๋วยจั๊บนายเอ็ก', 'Rotolini di riso in brodo pepato con maiale croccante (kuay jab). Se uno solo, questo.', 'Yaowarat Rd, 18-0:30', 'Nai Ek Roll Noodle Yaowarat'],
      ['Krua Porn Lamai', 'ครัวพรละมัย', 'Noodles sulla piastra rovente, con uovo, gamberi e calamari.', 'Plaeng Nam Rd, 10:30-2', 'Krua Porn Lamai Bangkok'],
      ['Khao Pad Pu Chang Phueak', 'ข้าวผัดปูช้างเผือก', 'Riso saltato col granchio. Un cuoco solo, quindi mezz’ora di attesa.', '18-23', 'ข้าวผัดปูช้างเผือก เยาวราช'],
      ['Pa Jin', 'ป้าจินหอยแครงลวก', 'Vongole scottate con salsa piccante. Chiedetele cotte, non crude.', 'Soi Phadung Dao, 18:30-0:30', 'ป้าจินหอยแครงลวก เยาวราช'],
      ['Pa Tong Go Savoey', 'ปาท่องโก๋เสวย', 'Bastoncini fritti caldi da intingere nella crema al pandan.', '17:30-23:30', 'Patonggo Savoey Yaowarat'],
      ['Pane tostato di Yaowarat', 'ขนมปังเจ้าอร่อยเด็ดเยาวราช', 'Panini alla brace ripieni di crema all’uovo. Il dolce da passeggio.', '452 Yaowarat Rd, 18-23:30', 'Yaowarat Toasted Bread']
    ],
    mangiareNota: 'Quasi tutti chiudono il lunedì: il 29 è martedì, quindi siete a posto. Gli orari vengono da un articolo aggiornato nel 2023, i singoli prezzi non li ho trovati: contate 50-120 baht per un piatto di noodles.',
    numero: ['18:30', 'L’ora giusta: i banchi sono aperti e la folla non è ancora al massimo'],
    attenti: [
      ['Pesce senza prezzo', 'Gamberoni e aragoste vanno a peso. Fatevi scrivere il totale prima che li mettano sulla griglia.'],
      ['Contanti', 'Banconote piccole, da 20, 50 e 100.'],
      ['Piccante', '“Mai phet” vuol dire senza piccante, “phet nit noi” poco piccante.']
    ],
    quando: 'Dalle 18:30. Tra le 19:30 e le 22:30 è piena.',
    pratico: [['Dal Wat Pho', 'Metropolitana: da Sanam Chai a Wat Mangkon, due fermate. I taxi a quell’ora restano fermi.'], ['Spesa', '250-300 baht a testa per mangiare in più posti'], ['Rientro', 'Taxi o Grab fino all’hotel, circa un quarto d’ora dopo le 22'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Arrivate con fame e dividete tutto in tre: così assaggiate sei piatti invece di due.'
  },

  thonburi: { segno: 'barca',
    nome: 'Canali di Thonburi', sotto: 'la città sull’acqua', th: 'คลองบางกอกน้อย', zona: 'Bangkok', foto: 'canale', giorno: 31,
    maps: 'Tha Chang Pier Bangkok', come: 'walking',
    cosa: 'La Bangkok sull’acqua, dall’altra parte del fiume.',
    testo: [
      'Prima delle strade Bangkok si girava in barca. I canali si chiamano khlong, e quasi tutti sono stati coperti d’asfalto. Sulla riva di Thonburi, che fu capitale per quindici anni prima di Bangkok, ne è rimasta una rete intera: case di legno su pali, templi con il molo davanti, gente che lava i piatti sul canale.',
      'Ci si va con una barca a coda lunga, una lancia stretta con il motore di un camion montato in fondo a un’asta. Fa un rumore terribile sul fiume. Poi si entra in un canale laterale, il barcaiolo rallenta, e si sentono le radio dalle cucine.'
    ],
    cercalo: [
      ['I nastri sulla prua', 'Sciarpe colorate e ghirlande di fiori legate alla punta della barca. Sono per Mae Ya Nang, lo spirito che la protegge: non si toccano e non ci si sale sopra con i piedi.'],
      ['Le casette degli spiriti', 'Piccoli templi su un palo, davanti a quasi ogni casa. Ci vive il padrone del terreno, quello vero, e ogni mattina gli si porta da bere.'],
      ['Le lucertole grosse', 'Nei canali vivono i varani d’acqua, lunghi anche due metri. Nuotano con la testa fuori e prendono il sole sui moli. Scappano loro.'],
      ['Il Buddha sopra i tetti', 'Al Wat Paknam c’è un Buddha seduto alto come un palazzo di venti piani. Si vede arrivare da dietro le case.'],
      ['La casa dell’artista', 'Baan Silapin, una casa di legno sul canale Bang Luang, con un caffè e le marionette. Lo spettacolo è verso le 14 e, per la Lonely Planet, solo nel weekend: il 31 è giovedì.']
    ],
    numero: ['1.200-2.500', 'I baht giusti per la barca intera, da una a due ore. Diviso tre.'],
    sapere: 'La capitale si spostò qui nel 1767, quando i birmani bruciarono Ayutthaya. Nel 1782 il nuovo re passò il fiume e fondò Bangkok sull’altra riva. Thonburi restò fuori dal progetto, ed è il motivo per cui è ancora così.',
    attenti: [
      ['Chi vi ferma per strada', 'Vicino ai templi c’è chi propone la barca a 3.000 o 4.500 baht, con il cartellone plastificato. Andate dritti al molo e chiedete al banco.'],
      ['Tre cose da fissare prima', 'Prezzo per la barca intera, durata, giro. Scrivetele sul telefono e fategliele vedere.'],
      ['Mercati galleggianti', 'Quelli proposti in centro sono messe in scena per turisti. Quelli veri funzionano solo nel weekend.'],
      ['Acqua', 'Ci si bagna un po’. Telefono in tasca quando incrociate un’altra barca.']
    ],
    quando: 'La mattina, prima del caldo. Sul canale la vita si vede presto.',
    pratico: [['Prezzo', 'Barca intera 1.200-2.500 baht'], ['Tempo', 'Un’ora e mezza o due'], ['Da dove', 'Molo di Tha Chang, a un quarto d’ora a piedi dall’hotel'], ['Cosa dire', '“Khlong Bangkok Noi e Bangkok Yai, due ore, torniamo qui”'], ['Controllato', '19 dicembre 2026. I prezzi vengono da due guide, non da un listino ufficiale.']],
    insomma: 'Chiedete due ore e i canali piccoli. In un’ora si vede soprattutto il fiume, che avete già visto dal traghetto.'
  },

  khaosan: { segno: 'festa',
    nome: 'Khao San e Rambuttri', sotto: 'il Capodanno in strada', th: 'ถนนข้าวสาร', zona: 'Bangkok', foto: 'khaosan', giorno: 31,
    maps: 'Khao San Road Bangkok', come: 'walking',
    cosa: 'La festa in strada di Capodanno, a otto minuti a piedi dall’hotel.',
    testo: [
      'Khao san vuol dire “riso non cotto”: era la via dei grossisti. Nel 1982 qualcuno affittò una stanza a un viaggiatore con lo zaino, e in dieci anni ogni casa di legno era diventata una pensione. Alex Garland ci fece cominciare The Beach. Oggi le pensioni sono quasi tutte hotel, e metà della gente per strada è thailandese.',
      'È rumorosa, piena di insegne e non se ne vergogna. Rambuttri, la via che le gira attorno, ha gli stessi bar sotto gli alberi e a un volume umano. Il quartiere si chiama Banglamphu ed è uno dei più vecchi della città: a cinque minuti dalla confusione ci sono botteghe che fanno un piatto solo da quarant’anni.',
      'La gente il conto alla rovescia lo viene a fare in strada. Un programma ufficiale per Khao San, però, a metà dicembre non c’era ancora. Il motivo per cui dormite in questo quartiere resta valido comunque: dopo mezzanotte si torna a piedi.'
    ],
    cercalo: [
      ['Gli scorpioni fritti', 'Li vendono da un vassoio con il cartello “foto 10 baht”. Si campa con le foto, non con gli scorpioni.'],
      ['Il forte bianco', 'Phra Sumen, del 1783, sul fiume in fondo a Phra Athit. È uno dei due rimasti dei quattordici che difendevano la città.'],
      ['I fuochi sul fiume', 'Il comune ha in programma una festa al parco Santichaiprakan, accanto al forte, dal 29 al 31, con i fuochi la sera del 31. Orari annunciati per il 21 dicembre.'],
      ['Il tempio tra le due vie', 'Il Wat Chana Songkhram. Si attraversa il cortile e si passa da Khao San a Phra Athit: è la scorciatoia di chi ci abita.']
    ],
    foto2: [['khaosan-2', 'La stessa strada, di giorno.']],
    mangiare: [
      ['Khun Daeng Guay Jab Yuan', 'คุณแดงก๋วยจั๊บญวน', 'Noodles tondi ed elastici in brodo denso e pepato, con salsiccia vietnamita. Perfetto per la prima sera, o per il giorno dopo.', '68 Phra Athit Rd, 10-20', 'Khun Daeng Guay Jab Yuan'],
      ['Krua Apsorn', 'ครัวอัปษร', 'La cucina di Bangkok come la fa una famiglia. Omelette di granchio alta tre dita e granchio con peperoncino giallo.', '169 Dinso Rd, 10:30-19:30 circa, chiuso domenica', 'Krua Apsorn Dinso Road'],
      ['Karim Roti-Mataba', 'โรตีมะตะบะ', 'Cucina musulmana: mataba, cioè una sfoglia ripiena di carne e cipolla, e curry massaman.', '136 Phra Athit Rd, orari non confermati', 'Karim Roti Mataba Phra Athit'],
      ['Thip Samai', 'ทิพย์สมัย', 'Il pad thai più famoso della città, cotto sul carbone e avvolto in una sfoglia d’uovo. C’è fila, ma scorre.', '313 Maha Chai Rd, orari su Maps', 'Thip Samai Pad Thai Maha Chai']
    ],
    mangiareNota: 'Il 31 dicembre e il 1° gennaio sono festa: molte botteghe di famiglia chiudono. Guardate Maps prima di muovervi. Il pad thai a 60 baht dei carretti di Khao San serve a riempire, non a giudicare il piatto.',
    attenti: [
      ['Telefono e soldi', 'In tasca davanti, con quella folla. Uno tiene i contanti di tutti, gli altri il minimo.'],
      ['Se vi perdete', 'Punto di ritrovo: l’ingresso dell’hotel. Con la rete intasata i messaggi arrivano tardi.'],
      ['Secchielli', 'I cocktail nel secchiello sono forti e non si sa con cosa. Meglio una birra.'],
      ['Taxi', 'Dopo le 22 non si trovano, e chi si ferma chiede quello che vuole.']
    ],
    quando: 'Dalle 22:30. A mezzanotte sulla strada non ci si muove: scegliete prima dove stare.',
    pratico: [['Prezzo', 'Gratis'], ['Tempo', 'Finché reggete'], ['Strada chiusa alle auto', 'Probabile ma non confermato al 15 dicembre'], ['Alternativa', 'I fuochi grandi sono a ICONSIAM, ma per tornare bisogna traversare mezza città con tutti gli altri'], ['Controllato', '19 dicembre 2026']],
    link: ['Capodanno a Bangkok, pagina aggiornata', 'https://visitbangkok.org/bangkok-events/new-years-eve-in-bangkok/'],
    insomma: 'Cena vera lontano da Khao San, birra a Rambuttri, e mezzanotte nella confusione. Alle due siete a letto.'
  },

  talatnoi: { segno: 'cibo',
    nome: 'Talat Noi', sotto: 'il vecchio quartiere dei meccanici', th: 'ตลาดน้อย', zona: 'Bangkok', foto: 'talatnoi', giorno: 30,
    maps: 'So Heng Tai Mansion Bangkok', come: 'transit',
    cosa: 'Il pezzo di Chinatown che scende al fiume: motori smontati, tempietti, murales e caffè.',
    testo: [
      'Talat Noi vuol dire “piccolo mercato”. È un quartiere cinese di magazzini sul fiume, dove si sono fermati hokkien e hakka, due popoli del sud della Cina. Poi sono arrivati i meccanici: nei vicoli ci sono ancora botteghe piene di motori, ingranaggi e assali impilati fino al soffitto.',
      'Dal 2016 ci sono anche i murales, dipinti per un festival di arte di strada, e nei vecchi magazzini hanno aperto i caffè. Non c’è un monumento da spuntare: si gira a caso, e il bello è quello.'
    ],
    cercalo: [
      ['So Heng Tai', 'Una casa cinese a corte dell’Ottocento, dove vivono ancora i discendenti di chi la costruì: un esattore delle tasse sui nidi di rondine. In mezzo al cortile c’è una piscina, perché ci fanno scuola di sub.'],
      ['Le botteghe dei motori', 'Pezzi di camion neri di grasso, accanto a un altarino rosso con l’incenso acceso.'],
      ['La vecchia Fiat', 'È quella della foto, scattata nel 2020: arrugginita in un vicolo, con le piante che le crescono attorno.'],
      ['Rong Kueak', 'Un piccolo santuario hakka sulla riva del fiume. La lapide è del 1889.'],
      ['Chow Sue Kong', 'Il santuario degli hokkien, del 1804. Chiude alle 16.'],
      ['Una chiesa gotica', 'La chiesa del Rosario, con la facciata verso il fiume. Nei giorni feriali apre solo dalle 16:30: basta da fuori.']
    ],
    mangiare: [
      ['Hong Sieng Kong', '', 'Caffè e piatti in vecchi magazzini sul fiume.', 'Soi Wanit 2, 10-20', 'Hong Sieng Kong Bangkok'],
      ['Mother Roaster', '', 'Caffè filtro in cima a una scala stretta, sopra un deposito di ricambi.', 'Charoen Krung 22, 9:30-17:30', 'Mother Roaster Talat Noi']
    ],
    mangiareNota: 'Per un pranzo thailandese, su Maps cercate i noodles aperti intorno a Charoen Krung: Chinatown è attaccata.',
    attenti: [
      ['Sono case e officine', 'Si lavora davvero: per fotografare le persone, prima un cenno.'],
      ['So Heng Tai', 'È una casa privata. Si entra pagando una cinquantina di baht o prendendo da bere.']
    ],
    quando: 'Dalle 11 alle 13:30, con il pranzo in zona. I caffè chiudono presto.',
    pratico: [['Prezzo', 'Gratis. So Heng Tai 50 baht'], ['Tempo', 'Due ore e mezza, col pranzo'], ['Dall’hotel', 'Metropolitana da Sam Yot a Hua Lamphong, due fermate, poi un quarto d’ora a piedi. In Grab è più semplice'], ['Controllato', '25 dicembre 2026']],
    credito: ['Foto di Phoebus 28, CC BY-SA 4.0, ridotta', 'https://commons.wikimedia.org/wiki/File:%E0%B8%A3%E0%B8%96%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2.jpg'],
    insomma: 'Tra le tre idee del 30 è quella con più carattere. Se ne fate una sola, questa.'
  },

  watsaket: { segno: 'tempio',
    nome: 'Wat Saket', sotto: 'il Monte d’Oro', th: 'วัดสระเกศ', zona: 'Bangkok', foto: 'watsaket', giorno: 30,
    maps: 'Wat Saket Golden Mount Bangkok', come: 'walking',
    cosa: 'Un tempio in cima a una collina finta, con la città vecchia tutta sotto.',
    testo: [
      'Bangkok è piatta, e questa collina è nata da un errore. Nell’Ottocento il re Rama III fece costruire qui una torre enorme, ma il terreno molle non la resse e crollò. Rimase una montagna di mattoni e fango, ci crebbero gli alberi, e i re successivi ci misero in cima la cupola d’oro che si vede oggi.',
      'Prima era un posto cupo. Nelle epidemie di colera i morti della città finivano qui, così tanti che gli avvoltoi di Wat Saket erano diventati famosi. Oggi si sale all’ombra, tra cascatelle e campane.'
    ],
    cercalo: [
      ['Gli avvoltoi', 'All’inizio della salita, tra le piante, ci sono le statue che ricordano quella storia.'],
      ['Le campane', 'Una fila lungo la scala: si suonano salendo, porta bene.'],
      ['La vista', 'In cima, sulla terrazza: i tetti della città vecchia da una parte, i grattacieli dall’altra.']
    ],
    numero: ['320', 'I gradini, bassi e a spirale. C’è chi ne conta 344'],
    attenti: [
      ['Spalle e ginocchia', 'È un tempio: maglietta e pantaloni sotto il ginocchio.'],
      ['Non troppo tardi', 'L’orario dice 19, ma c’è chi racconta di essere stato fatto scendere dalle 17:30.']
    ],
    quando: 'Verso le 16: la luce è già bassa, e si torna in hotel in tempo per la Muay Thai.',
    pratico: [['Prezzo', '100 baht a testa, contanti'], ['Tempo', 'Un’ora'], ['Orari', '7-19, tutti i giorni'], ['Dall’hotel', 'Un quarto d’ora a piedi'], ['Controllato', '25 dicembre 2026']],
    credito: ['Foto di กสิณธร ราชโอรส, CC BY-SA 4.0, ridotta', 'https://commons.wikimedia.org/wiki/File:(2019)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%81%E0%B8%A8%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3_%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9B%E0%B9%89%E0%B8%AD%E0%B8%A1%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%9A%E0%B8%A8%E0%B8%B1%E0%B8%95%E0%B8%A3%E0%B8%B9%E0%B8%9E%E0%B9%88%E0%B8%B2%E0%B8%A2_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_(15).jpg'],
    insomma: 'Un’ora sola, vicino a casa, e capite com’è fatta la città.'
  },

  muay: { segno: 'guanto',
    nome: 'Rajadamnern', sotto: 'lo stadio della Muay Thai', th: 'สนามมวยราชดำเนิน', zona: 'Bangkok', foto: 'muay', giorno: 30,
    maps: 'Rajadamnern Boxing Stadium', come: 'driving',
    cosa: 'Lo stadio più antico della boxe thailandese, del 1945.',
    testo: [
      'La Muay Thai si chiama l’arte degli otto arti: due pugni, due gomiti, due ginocchia, due tibie. Nasce come tecnica di guerra, per chi aveva perso la spada. Le regole moderne, con i guantoni e le riprese, sono degli anni Venti.',
      'Prima di ogni incontro i pugili ballano. Si chiama wai khru, il saluto al maestro, e ognuno ha il suo. Poi attacca un’orchestrina vera, oboe, tamburi e cimbali, e accelera quando il combattimento si scalda.',
      'Siete fortunati con il giorno. Il mercoledì c’è la serata tradizionale: otto incontri da cinque riprese, pubblico thailandese, scommesse. Il sabato invece lo stadio diventa uno spettacolo con luci e musica, più corto e più caro.'
    ],
    cercalo: [
      ['La fascia in testa', 'Il mongkhon, benedetto da un monaco. Lo toglie l’allenatore, e solo lui, prima che si cominci.'],
      ['Le prime due riprese', 'Sembra che non succeda niente. Si studiano, e il pubblico fissa le quote. Alla terza cambia tutto.'],
      ['Il pubblico che fa gesti', 'Dita alzate e mani che sventolano: sono scommesse, da una parte all’altra della sala, senza scrivere nulla.'],
      ['Chi balla all’ultima ripresa', 'Chi sa di avere vinto ai punti smette di attaccare e gira attorno all’altro. Non è paura, è aritmetica.'],
      ['L’urlo a ogni ginocchiata', '“Oi!” tutti insieme. Dopo mezz’ora lo fate anche voi.']
    ],
    numero: ['8', 'Gli incontri del mercoledì, da cinque riprese ciascuno'],
    sapere: 'I calci valgono più dei pugni. Un pugno che non fa barcollare quasi non conta, una tibia sulle costole sì: per questo chi sembra prenderle di più a volte vince.',
    attenti: [
      ['Biglietti', 'Li avete già. Fuori c’è chi offre posti “speciali”: tirate dritto.'],
      ['Il vostro posto', 'Terza classe, settore 11: in alto, tra i tifosi e chi scommette. Non c’è numero, quindi chi arriva prima sceglie.'],
      ['Scommesse', 'Guardatele e basta.'],
      ['Stanchezza', 'Se la sera prima avete fatto tardi, gli ultimi quattro incontri bastano.']
    ],
    quando: 'Si comincia alle 18 e si finisce alle 21:30. I più forti sono a metà serata, ma il posto è libero: meglio esserci per l’inizio.',
    pren: 'muay', pratico: [['Biglietti', 'Già pagati, 900 baht a testa'], ['Orario', 'Dalle 18 alle 21:30'], ['Da mangiare', 'Dentro lo stadio'], ['Dall’hotel', 'Dieci minuti di taxi'], ['Controllato', '20 dicembre 2026, sui vostri biglietti']],
    link: ['Il sito dello stadio', 'https://rajadamnern.com/tickets/'],
    insomma: 'Anche se la boxe non vi interessa, andateci per il rumore.'
  },

  ayutthaya: { segno: 'tempio',
    nome: 'Ayutthaya', sotto: 'la capitale bruciata', th: 'อยุธยา', zona: 'Bangkok', foto: 'radici', giorno: 1,
    maps: 'Wat Mahathat Ayutthaya', come: 'driving',
    cosa: 'Fu una delle città più grandi del mondo. Nel 1767 i birmani la rasero al suolo.',
    testo: [
      'Dal 1350 fu la capitale del Siam, su un’isola tra tre fiumi. Nel Seicento ci vivevano portoghesi, olandesi, francesi, persiani e samurai giapponesi, ognuno nel suo quartiere, e gli ambasciatori europei scrivevano a casa di templi dorati: erano più di quattrocento.',
      'L’assedio birmano durò quattordici mesi. Quando la città cadde bruciò per giorni, e l’oro dei templi fu fuso e portato via. I siamesi non la ricostruirono: scesero lungo il fiume e fondarono Bangkok, usando anche i mattoni di qui. Restano torri senza intonaco, colonne spezzate e file di Buddha senza testa.',
      'Le teste le presero i soldati, poi i mercanti d’arte. Una però è rimasta, al Wat Mahathat. Un albero le è cresciuto attorno, e le radici la tengono come in una mano.'
    ],
    cercalo: [
      ['Torri a pannocchia, torri a campana', 'Quelle a pannocchia si chiamano prang e sono di stile khmer, quello di Angkor. Quelle a campana sono chedi, e vengono dallo Sri Lanka. Qui ci sono tutte e due, spesso nello stesso cortile.'],
      ['La cripta del Wat Ratchaburana', 'Una scala ripida scende dentro la torre, con pitture del Quattrocento. Nel 1957 i ladri ci trovarono un tesoro d’oro; quello che fu recuperato è al museo della città.'],
      ['Tre campane in fila', 'Il Wat Phra Si Sanphet era la cappella dei re. Fu il modello del tempio di smeraldo che avete visto a Bangkok tre giorni fa.'],
      ['I muri storti', 'Le torri pendono perché il terreno è fango di fiume. Al Wat Mahathat la più alta, 43 metri, è crollata due volte.'],
      ['I vestiti a noleggio', 'Al Wat Chaiwatthanaram metà dei visitatori è in abito di corte. È per via di una telenovela ambientata qui, che ha fermato il paese nel 2018.']
    ],
    foto2: [['ayutthaya', 'Le file di Buddha del Wat Yai Chai Mongkhon.'], ['ayutthaya-2', 'La grande torre dello stesso tempio, a est dell’isola.']],
    mangiare: [
      ['Pa Lek', 'ก๋วยเตี๋ยวเรือป้าเล็ก', 'Boat noodles davanti al Wat Mahathat: brodo scuro di spezie e sangue, ciotole piccole. Tre o quattro a testa.', 'Bang Ian Rd, 8-17, chiuso mercoledì', 'ก๋วยเตี๋ยวเรือป้าเล็ก อยุธยา'],
      ['Gamberi di fiume', 'กุ้งแม่น้ำเผา', 'Grandi come una mano, aperti in due e grigliati. Si paga a peso: fatevi dire il totale prima.', 'Ristoranti lungo il fiume, la sera', 'grilled river prawns Ayutthaya riverside'],
      ['Roti sai mai', 'โรตีสายไหม', 'Zucchero filato avvolto in una crêpe sottile e verde. Il dolce della città, e viaggia bene in treno.', 'Banchi nel centro dell’isola', 'โรตีสายไหม อยุธยา']
    ],
    mangiareNota: 'Pa Lek chiude alle 17 e finisce prima: i boat noodles si mangiano appena arrivati, non a cena. Il 1° gennaio può restare chiuso, guardate Maps.',
    numero: ['417', 'Gli anni in cui fu capitale. Bangkok è ferma a 244.'],
    attenti: [
      ['Davanti alla testa ci si abbassa', 'Per la foto bisogna stare accovacciati: la vostra testa non deve superare la sua. C’è un custode che controlla.'],
      ['Gli zaini', 'In stazione c’è un deposito, ma le notizie sono vecchie. Chiedete appena arrivati; se è chiuso, li porta il tuk-tuk o un caffè lì accanto.'],
      ['Elefanti', 'Offrono il giro tra i templi in groppa. Lasciate perdere.'],
      ['Folla', 'È Capodanno: i thailandesi vanno al tempio a cominciare l’anno. È bello, ma ci vuole più tempo.']
    ],
    quando: 'Dalle 14. Il Wat Chaiwatthanaram per ultimo: il sole scende verso le 18 e d’inverno il venerdì sera lo illuminano.',
    pratico: [['Orari', 'Templi 8-18 circa, quello del tramonto 18:30'], ['Prezzo', '50 o 80 baht a tempio'], ['Tempo', 'Quattro ore'], ['Biglietto unico', 'Sei templi a 220 baht, o 300 secondo le guide più recenti'], ['Mezzo', 'Tuk-tuk per il pomeriggio, 600-1.000 baht per tre o quattro ore'], ['Giro', 'Wat Mahathat, Wat Ratchaburana, Wat Phra Si Sanphet, tramonto al Wat Chaiwatthanaram'], ['Controllato', '19 dicembre 2026. Sui prezzi le fonti non concordano: conta il cartello alla cassa.']],
    insomma: 'Quattro templi bastano. Dal quinto in poi sono mattoni: meglio un’ora al tramonto sul fiume.'
  },

  treno: { pren: 'treno', segno: 'treno',
    nome: 'Treno 13', sotto: 'la notte verso il Nord', th: 'สถานีรถไฟอยุธยา', zona: 'Bangkok', foto: 'treno', giorno: 1,
    maps: 'Ayutthaya Railway Station', come: 'driving',
    cosa: 'Si sale ad Ayutthaya alle 21:09, ci si sveglia tra le montagne.',
    testo: [
      'Siete in seconda classe, carrozza 10, cuccette 5, 6 e 7, nello stesso scompartimento. Di giorno sono poltrone una di fronte all’altra. Dopo la partenza passa un addetto in divisa, tira giù i letti e in due minuti li prepara con lenzuola pulite e una tendina ciascuno. La 6 è quella sotto: più larga, e col finestrino.',
      'Il treno 13 usa carrozze più vecchie del treno 9, e molti lo preferiscono per questo: il vagone ristorante non ha l’aria condizionata, e i finestrini si aprono.',
      'La parte bella è alla fine. Dopo Lampang il treno rallenta, sale tra colline coperte di bosco e passa su un ponte dopo l’altro. Poi c’è la galleria di Khun Tan, un chilometro e trecento metri, e dall’altra parte siete nel Nord.'
    ],
    cercalo: [
      ['Il capostazione', 'Dà il via con la bandiera verde e una campana d’ottone. Nelle stazioni piccole suona anche di notte.'],
      ['La nebbia nelle risaie', 'Verso le 7, con la luce radente. State dal lato del finestrino aperto, non quello della carrozza.'],
      ['L’uscita dalla galleria', 'Sopra l’imbocco nord è sepolto Emil Eisenhofer, l’ingegnere tedesco che la scavò. Morì vecchio, nel 1962, e lo riportarono qui.']
    ],
    numero: ['11 anni', 'Per scavare la galleria, dal 1907 al 1918. In mezzo ci fu la guerra, e gli ingegneri tedeschi furono arrestati.'],
    attenti: [
      ['Biglietti', 'Stampati: li chiedono su carta.'],
      ['Freddo', 'L’aria condizionata è forte tutta la notte: felpa, tappi e mascherina a portata di mano, non in fondo allo zaino.'],
      ['Alcol', 'Vietato su treni e stazioni, regola confermata a maggio 2026. Non portate birre.'],
      ['Cena', 'Mangiate prima. Sul treno si trova poco e costa di più. Compratevi acqua e qualcosa per la mattina.'],
      ['Bagni', 'Ai due capi della carrozza, con il finestrino che dà fuori: non usateli in stazione. Doccia non c’è.']
    ],
    quando: 'In stazione alle 20:40. Sveglia verso le 7.',
    pratico: [['Partenza', 'Ayutthaya 21:09'], ['Arrivo', 'Chiang Mai 8:45, spesso in ritardo'], ['Posti', 'Carrozza 10, cuccette 5, 6, 7'], ['Binario', 'Chiedetelo in stazione, e fatevi trovare pronti: il treno si ferma poco'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Non dormirete benissimo, ma il caffè al finestrino aperto alle sette di mattina ve lo ricorderete.'
  },

  chiangmai: { segno: 'tempio',
    nome: 'Chiang Mai', sotto: 'la città vecchia', th: 'เชียงใหม่', zona: 'Il Nord', foto: 'chiangmai-2', giorno: 2,
    maps: 'Wat Phra Singh Chiang Mai', come: 'walking',
    cosa: 'Un quadrato di mura e fossati con dentro decine di templi.',
    testo: [
      'Il nome vuol dire “città nuova”, e la città nuova è del 1296. Era la capitale del Lanna, “un milione di risaie”, un regno a parte con la sua lingua, la sua scrittura e la sua cucina. Per due secoli fu dei birmani, poi vassallo del Siam, che se lo annesse solo alla fine dell’Ottocento. Qui vi diranno ancora che loro non sono proprio di giù.',
      'Si vede nei templi: tetti bassi a più falde che quasi toccano terra, legno scuro, oro su lacca rossa. Niente specchietti e niente guglie, rispetto a Bangkok sembra un altro paese.',
      'Si gira a piedi. Il quadrato ha un lato di un chilometro e mezzo, i vicoli si chiamano soi e dentro ci sono giardini, caffè e monaci ragazzini in bicicletta.'
    ],
    cercalo: [
      ['La torre spezzata', 'Il Wat Chedi Luang fu l’edificio più alto del Lanna. Perse la cima nel Cinquecento per un terremoto, o nel Settecento per le cannonate: le due versioni convivono. I restauratori si sono fermati prima della punta, perché nessuno sa com’era.'],
      ['L’elefante vero', 'Sul lato sud della stessa torre ci sono cinque elefanti. Quattro sono copie: l’originale è l’ultimo a destra.'],
      ['Il pavone sul cane', 'Sulla facciata del Wat Phan Tao, il tempio di teak accanto. Il cane era il segno zodiacale del principe che ci abitava: dentro ci sono 28 colonne, ognuna un albero intero.'],
      ['Il Buddha Leone', 'È nella cappella piccola dietro al Wat Phra Singh, non nella sala grande. Attorno, pitture di vita quotidiana: cercate i tatuaggi sulle cosce degli uomini.'],
      ['I tavoli sotto l’albero', 'Al Chedi Luang i monaci giovani aspettano i viaggiatori per fare pratica d’inglese. Si chiama monk chat ed è gratis. Chiedetegli a che ora si svegliano.']
    ],
    foto2: [['luang', 'Wat Chedi Luang: la torre senza la cima.'], ['nastri', 'I nastri con i segni zodiacali, si appendono per il proprio anno di nascita.'], ['chiangmai', 'I tetti bassi e scuri sono il segno del Nord.']],
    mangiare: [
      ['Khao Soi Khun Yai', 'ข้าวซอยคุณยาย', 'Khao soi: noodles all’uovo in brodo di curry e cocco, con altri noodles fritti sopra. Lo fa “la nonna”, in un cortile sotto gli alberi.', 'Sri Phum Soi 8, 10-14, chiuso domenica', 'Khao Soi Khun Yai Chiang Mai'],
      ['Khao Soi Lamduan Fa Ham', 'ข้าวซอยลำดวนฟ้าฮ่าม', 'Dal 1943. Dicono che il latte di cocco nel khao soi ce l’abbiano messo loro.', '352 Charoen Rat Rd, 9-16', 'Khao Soi Lamduan Fa Ham'],
      ['SP Chicken', 'เอสพีไก่ย่าง', 'Polli interi che girano davanti alla brace con aglio e pepe. Con riso glutinoso e insalata di papaya.', 'Accanto al Wat Phra Singh, 11-21', 'SP Chicken Chiang Mai'],
      ['Khao kha moo Chang Phuak', 'ข้าวขาหมูช้างเผือก', 'Stinco di maiale stufato per ore, su riso e uovo. La cuoca si riconosce dal cappello da cowboy.', 'Porta nord, dalle 17', 'ข้าวขาหมูช้างเผือก'],
      ['Sai ua', 'ไส้อั่ว', 'La salsiccia del Nord: citronella, peperoncino e lime. Si compra a pezzi in qualsiasi mercato.', 'Mercati della sera', 'sai ua Chiang Mai market']
    ],
    mangiareNota: 'Il khao soi è un piatto da pranzo: le botteghe buone chiudono tra le 14 e le 16, e spesso finiscono prima. Costa 50-80 baht.',
    numero: ['730', 'Gli anni compiuti dalla città nel 2026'],
    sapere: 'Il Buddha di smeraldo che avete visto a Bangkok abitò qui fino al 1475 o poco dopo, nella nicchia est del Chedi Luang. Adesso ce n’è una copia in giada.',
    attenti: [
      ['La colonna della città', 'Nella cappella accanto all’ingresso del Chedi Luang le donne non possono entrare. È scritto fuori.'],
      ['Tigri ed elefanti', 'In ogni vetrina vendono gite a toccarli. Non fanno per voi.'],
      ['Nei mercati', 'Prima si fa tutto il giro, poi si compra. Le stesse cose tornano dieci banchi dopo a un altro prezzo.']
    ],
    quando: 'Templi la mattina, khao soi a mezzogiorno, e quando fa buio il mercato.',
    pratico: [['Prezzo', 'Chedi Luang 50 baht, Phra Singh 20-50'], ['Tempo', 'Tre ore per tre templi vicini'], ['Orari', 'Wat Phra Singh e Chedi Luang aprono presto; sulla chiusura si va dalle 17 alle 22'], ['Sabato sera', 'Mercato di Wualai, dalle 16. A metà strada il Wat Sri Suphan, un tempio tutto d’argento'], ['Domenica sera', 'Mercato di Ratchadamnoen, dalle 16: si mangia nei cortili dei templi'], ['Musica', 'North Gate Jazz Co-op, sotto la porta nord, dalle 19'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Due templi e mezzo sono la misura giusta. Poi sedetevi: questa è la città in cui rallentare.'
  },

  suthep: { segno: 'tempio',
    nome: 'Doi Suthep', sotto: 'a piedi, dal sentiero dei monaci', th: 'วัดพระธาตุดอยสุเทพ', zona: 'Il Nord', foto: 'suthep', giorno: 3,
    maps: "Monk's Trail Chiang Mai", come: 'driving',
    cosa: 'Il tempio d’oro sopra la città, raggiunto come si faceva una volta.',
    testo: [
      'Doi vuol dire montagna. La leggenda dice che il posto lo scelse un elefante bianco. Nel 1383 gli legarono sulla schiena una reliquia, un frammento di osso della spalla del Buddha, e lo lasciarono andare. Lui salì fin qui, barrì tre volte e morì.',
      'Prima della strada, che è del 1935, i monaci salivano nel bosco, e il sentiero c’è ancora. Gli alberi sono segnati con strisce di stoffa arancione: sono pezzi di tonaca, e un albero vestito da monaco non si taglia.',
      'A metà strada c’è il Wat Pha Lat, “il tempio della roccia inclinata”. Muschio, statue mangiate dall’umidità, un ruscello che scorre sul sasso liscio e la città in fondo. Era il posto dove i pellegrini si riposavano. Per molti è più bello di quello in cima.'
    ],
    cercalo: [
      ['Il serpente che esce da un altro serpente', 'La ringhiera della scala sono due naga, i serpenti d’acqua, lunghi quanto i 306 gradini. Guardate le teste: escono dalla bocca di un altro mostro, il makara.'],
      ['La statua dell’elefante', 'È sulla prima terrazza, con il reliquiario sulla schiena.'],
      ['Chi cammina in tondo', 'Attorno alla torre d’oro si fanno tre giri in senso orario, con un fiore di loto, una candela e tre bastoncini d’incenso. Potete farli anche voi.'],
      ['Le campane', 'Una fila lungo la terrazza. Si suonano tutte, una dopo l’altra, piano.'],
      ['La pista dell’aeroporto', 'Dal belvedere si vede la città intera e la pista che la taglia. Mercoledì partite da lì.']
    ],
    foto2: [['suthep-2', 'Il cortile d’oro in cima.']],
    numero: ['306', 'I gradini dell’ultima scala, dopo due ore e mezza di bosco'],
    attenti: [
      ['Il sentiero si paga', 'Da ottobre 2025 chi sale a piedi paga 100 baht di ingresso al parco. Le guide che lo danno gratis sono vecchie. Tenete il biglietto.'],
      ['La seconda metà è più dura', 'Fino al Wat Pha Lat è una passeggiata, dopo è ripida. Se siete cotti, dal Pha Lat si esce sulla strada e si ferma un songthaew.'],
      ['Vestiti', 'Spalle e ginocchia coperte in tutti e due i templi. Portate una maglietta asciutta per la cima.'],
      ['Acqua', 'Un litro e mezzo a testa: lungo il sentiero non c’è niente.']
    ],
    quando: 'Partenza alle 7:30, con il fresco. Siete in cima verso le 10, quando arrivano anche i gruppi in pullman: il posto tranquillo è il Wat Pha Lat, a metà.',
    pratico: [['Orari', 'Tempio dalle 6, fino al tardo pomeriggio almeno'], ['Prezzo', 'Sentiero 100 baht, tempio 30-50'], ['Tempo', 'Due ore e mezza di salita'], ['Fino al Wat Pha Lat', 'Due chilometri, 40-50 minuti'], ['Per scendere', 'Songthaew, il pick-up rosso con le panche: 60-80 baht a testa fino alla città vecchia'], ['Funivia', 'Salta i 306 gradini, 20-30 baht'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Se uno dei tre non ha voglia di salire, può venire in songthaew e trovarvi in cima. Ma il pezzo da non perdere è il Wat Pha Lat.'
  },

  karen: { pren: 'motho', segno: 'monte',
    nome: 'Mae Klang Luang', sotto: 'la notte al villaggio karen', th: 'บ้านแม่กลางหลวง', zona: 'Il Nord', foto: 'karen', giorno: 4,
    maps: 'Ban Mae Klang Luang', come: 'driving',
    cosa: 'Case di legno, risaie a gradoni e caffè, dentro il parco del Doi Inthanon.',
    testo: [
      'I karen sono uno dei popoli delle montagne tra Thailandia e Birmania. Tra loro si chiamano pga k’nyau, che vuol dire semplicemente “persone”. Non c’entrano con i villaggi delle “donne giraffa” che vendono ai turisti: qui si coltiva riso, fiori e caffè, e si va a scuola in paese.',
      'Il caffè ha una storia. Fino agli anni Settanta su queste montagne si coltivava oppio. Poi il re Bhumibol avviò un progetto per sostituirlo con altro, e tra le altre cose arrivò l’arabica. Cresce all’ombra del bosco, senza tagliare gli alberi.',
      'Il villaggio accoglie viaggiatori dal 1999 con una regola semplice: li ospitano le famiglie, e i soldi restano lì. Voi dormite da Motho, in una casa di legno per tre.'
    ],
    cercalo: [
      ['I ponti di bambù', 'Sul sentiero di Pha Dok Siew si passa il torrente su passerelle legate a mano. Dopo le piogge le rifanno.'],
      ['Le vipere verdi', 'Le guide ne trovano spesso una arrotolata su un ramo. Non si muove. Non toccate i rami senza guardare.'],
      ['Le tuniche', 'Le donne sposate portano camicia e gonna colorate, le ragazze una tunica bianca lunga. Ormai solo nei giorni di festa.'],
      ['I ciliegi', 'Tra fine dicembre e metà gennaio sulle montagne fioriscono i ciliegi selvatici, rosa forte. Durano due settimane: chiedete a Motho se sono partiti.'],
      ['Chi vi fa il caffè', 'Lo tosta, lo macina e ve lo passa a mano davanti, in una stanza nera di fumo. Se ne può comprare un sacchetto.']
    ],
    numero: ['1999', 'L’anno in cui il villaggio cominciò a ospitare viaggiatori, in casa propria'],
    attenti: [
      ['Le risaie', 'La foto è d’autunno: a gennaio il riso è già tagliato e i gradoni sono marroni. Restano belli verso sera, con la luce bassa.'],
      ['La sera', 'Di notte si va sotto i dieci gradi e la casa non ha riscaldamento. Felpa per dormire. La cucina chiude alle 20.'],
      ['Contanti', 'Niente bancomat e niente carte: servono per guida, parco, cena, casa e caffè.'],
      ['In casa', 'Scarpe fuori. E si chiede prima di fotografare le persone.']
    ],
    quando: 'Il sentiero in tarda mattinata, le risaie dopo le 15.',
    pratico: [['Prezzo', 'Guida 200-220 baht in tre'], ['Tempo', 'Due o tre ore di cammino, in discesa'], ['Parco', '300 baht a testa, più 30 per l’auto. Chiedete se il biglietto vale anche domani'], ['Casa, auto e giro', 'Da Motho 8.400 baht in tre. Caparra già pagata, lì ne restano 5.880'], ['Scarpe', 'Con la suola buona: vicino alla cascata si scivola'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Non c’è niente da vedere in particolare, ed è il bello. Sedetevi con il caffè e guardate la valle.'
  },

  inthanon: { segno: 'monte',
    nome: 'Kew Mae Pan', sotto: 'l’alba sul tetto della Thailandia', th: 'กิ่วแม่ปาน', zona: 'Il Nord', foto: 'inthanon', giorno: 5,
    maps: 'Kew Mae Pan Nature Trail', come: 'driving',
    cosa: 'Un sentiero in cresta, con le nuvole sotto i piedi.',
    testo: [
      'Il Doi Inthanon è la montagna più alta della Thailandia, 2.565 metri, e geologicamente è l’ultima gobba dell’Himalaya. Porta il nome di un re di Chiang Mai, Inthawichayanon, che temeva per le sue foreste e chiese di essere sepolto quassù.',
      'Il sentiero è un anello di tre chilometri. Prima c’è il bosco umido, con i tronchi coperti di muschio come se avessero la pelliccia. Poi si esce all’improvviso su una prateria a picco sulla valle. Se la notte è stata fredda le nuvole restano in basso, e voi siete sopra.',
      'Poco lontano ci sono la vetta, che è nel bosco e non ha vista, e le due pagode costruite per i sessant’anni del re, nel 1987, e della regina, nel 1992.'
    ],
    cercalo: [
      ['Da che parte sorge', 'L’alba si guarda dal belvedere sulla strada, accanto al parcheggio, che dà a est. La cresta del sentiero guarda a ovest: lì si va dopo, per il mare di nuvole.'],
      ['I rododendri rossi', 'Alberi, non cespugli. Fioriscono tra dicembre e febbraio sulla cresta: qui crescono solo in alto.'],
      ['La brina', 'La chiamano mae khaning. Quando gela, i thailandesi fanno ore di macchina per fotografarla sull’erba.'],
      ['La capra invisibile', 'Sulle rocce vive il goral, una capra selvatica grigia rimasta in poche montagne. La guida sa dove guardare.'],
      ['Le due pagode', 'Quella del re è marrone e ha immagini severe, quella della regina è viola e piena di fiori.']
    ],
    foto2: [['pagode', 'Le pagode gemelle sul Doi Inthanon.']],
    numero: ['2.565 m', 'La vetta. Il cartello con la quota è la foto più scattata del Nord.'],
    attenti: [
      ['Freddo vero', 'In cima ci sono pochi gradi, e il 20 ottobre erano già nove. Tutti gli strati che avete, e la giacca a vento sopra.'],
      ['Guida', 'È obbligatoria e non si prenota: si prende al banco del parcheggio, e i primi partono per primi. Uno fa la fila, due guardano l’alba.'],
      ['Se c’è nebbia', 'Capita. Aspettate mezz’ora prima di rinunciare: si apre e si chiude in fretta.'],
      ['Contanti', 'Sulla montagna non ci sono bancomat.']
    ],
    quando: 'Al parcheggio verso le 5:15, per stare davanti in fila. Il sentiero apre alle 6, il sole esce poco prima delle 7.',
    pratico: [['Orari', '6-16, da novembre a maggio'], ['Prezzo', 'Guida 200-220 baht in tre'], ['Tempo', 'Due o tre ore, 3 km ad anello'], ['Difficoltà', 'Facile, con qualche gradino ripido'], ['Pagode', 'Ingresso a parte, contanti'], ['Controllato', '19 dicembre 2026. Il sentiero è aperto da novembre.']],
    insomma: 'È la sveglia peggiore del viaggio e il posto per cui la farete volentieri. Chiedete a Motho la sera prima com’è il cielo.'
  },

  sok: { pren: 'keereetara', segno: 'barca',
    nome: 'Lago Cheow Lan', sotto: 'Khao Sok', th: 'เขื่อนรัชชประภา', zona: 'Il Sud', foto: 'sok', giorno: 6,
    maps: 'https://maps.app.goo.gl/umBDPJ8QB7UVHYqu5',
    cosa: 'Torri di roccia che escono dall’acqua, e una notte in una casa galleggiante.',
    testo: [
      'Il lago non è naturale. Tra il 1982 e il 1987 costruirono una diga, l’acqua salì per mesi e riempì le valli. Le isole che vedete erano cime di montagne. Sotto c’è il villaggio di Ban Chiew Lan: 385 famiglie furono spostate, e il lago ha preso il suo nome.',
      'Mentre l’acqua saliva gli animali restarono intrappolati sulle cime. Un guardaparco, Seub Nakhasathien, passò mesi in barca a prenderli uno per uno: fu il primo salvataggio di fauna selvatica mai fatto in Thailandia. Oggi è una specie di eroe nazionale.',
      'Attorno c’è una delle foreste pluviali più antiche del mondo, e pareti di calcare che arrivano a 960 metri, tre volte quelle della baia di Phang Nga. Da Keereetara si dorme sull’acqua. La sera si spegne tutto e restano le rane; all’alba, prima di vederli, si sentono i gibboni.'
    ],
    cercalo: [
      ['I tre amici', 'Le rocce delle cartoline, tre pinnacoli in fila che escono dall’acqua. I thailandesi le chiamano Khao Sam Kloe, “i tre amici”. Voi siete in tre.'],
      ['Gli alberi morti', 'Tronchi bianchi che spuntano nelle insenature: è la foresta di prima, ancora in piedi. Ci si posano le aquile pescatrici.'],
      ['Il canto dei gibboni', 'Poco dopo l’alba. Comincia uno, sale di tono come una sirena, e gli altri rispondono dall’altra riva.'],
      ['I buceri', 'Uccelli grandi con il becco a elmo. Si sentono prima di vederli: le ali fanno il rumore di un treno a vapore.'],
      ['Gli elefanti sulla riva', 'Vengono a bere all’alba e al tramonto. Chi lavora sul lago dà il 15-20 per cento di probabilità in due giorni.']
    ],
    foto2: [['sok-nebbia', 'L’alba sul lago.'], ['sok-case', 'Case galleggianti del lago, dall’alto.']],
    numero: ['960 m', 'Le pareti più alte. Il calcare di Phang Nga, dove girarono James Bond, arriva a un terzo.'],
    attenti: [
      ['Ritrovo', 'A terra da Keeree @Chiewlarn entro le 12. La barca parte a quell’ora. Non andate da soli al molo.'],
      ['Contanti', '8.235 baht in tutto: 7.335 di saldo e 900 per il parco, 300 a testa. Ritirateli in aeroporto.'],
      ['Telefono', 'Sul lago la rete quasi non c’è. Avvisate casa prima, e scaricate la mappa di Koh Lanta per domani.'],
      ['In barca', 'Un’ora circa, e si prendono schizzi: telefono e documenti in un sacchetto. Preparate uno zaino piccolo per la notte.'],
      ['Di notte', 'Le barche si fermano dal tramonto all’alba. Portatevi una torcia per i camminamenti.']
    ],
    quando: 'Il bagno nel pomeriggio, la barca alle 6:30 con la nebbia.',
    pratico: [['Tempo', 'Dalle 12 alle 9 di domani'], ['Parco', '300 baht a testa, in contanti'], ['Compreso', 'Barca, pasti e uscite: il programma è quello del vostro voucher'], ['Corrente', 'In molte case galleggianti solo la sera e la notte. Caricate tutto prima'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Non cercate cose da fare. Un tuffo dal portico, una canoa, e svegliatevi per la nebbia anche se piove.'
  },

  lanta: { pren: 'nature', segno: 'mare',
    nome: 'Koh Lanta', sotto: 'quattro notti per finire', th: 'เกาะลันตา', zona: 'Il Sud', foto: 'tramonto', giorno: 7,
    maps: 'Nature Beach Resort Koh Lanta', come: 'driving',
    cosa: 'Chilometri di spiaggia a ovest, pescatori a est.',
    testo: [
      'Koh vuol dire isola. Questa è lunga e stretta, e ha due facce. Sul lato ovest una spiaggia dietro l’altra, tutte rivolte al tramonto. Sul lato est il paese vecchio, dove il turismo non è mai passato davvero.',
      'Voi siete a Klong Nin, a metà dell’isola: sabbia lunga, bar di legno con i cuscini per terra e la strada subito dietro. Si cena, si beve e si torna in camera senza mai mettersi le scarpe.',
      'Il paese vecchio si chiama Ban Si Raya. Era il porto delle navi arabe e cinesi tra Phuket, Penang e Singapore. Due secoli fa arrivarono famiglie dal Fujian, che facevano carbone con le mangrovie e costruirono case di legno su palafitte, strette davanti e lunghissime verso il mare. Ci convivono ancora musulmani, cinesi e gli Urak Lawoi, il popolo del mare che c’era prima di tutti e viveva in barca.'
    ],
    cercalo: [
      ['Dentro le case', 'Quelle del paese vecchio sono strette e profondissime: negozio sulla strada, cortile in mezzo, terrazza sull’acqua. Tanti bar vi lasciano arrivare in fondo.'],
      ['Il tempio rosso sul molo', 'Un santuario cinese in fondo a un pontile, con due draghi d’oro di guardia.'],
      ['L’aragosta blu', 'All’inizio del molo lungo 426 metri. In fondo si vede tutto il paese dall’acqua.'],
      ['Il museo in municipio', 'Il vecchio ufficio del distretto, in legno. Foto, una barca tradizionale e lo tsunami del 2004. Gli orari non li pubblica nessuno: se è aperto, entrate.'],
      ['Il richiamo alla preghiera', 'Cinque volte al giorno. L’isola è in gran parte musulmana: in spiaggia fate come volete, in paese mettetevi una maglietta.']
    ],
    foto2: [['palma', 'Verso le sei la spiaggia è tutta così.']],
    mangiare: [
      ['Pinto', 'ปิ่นโต', 'Terrazza sul mare nel paese vecchio. Insalata di pomelo, pesce al vapore, riso e mango. Il nome è quello del portavivande di latta.', 'Lanta Old Town, 11:30-21', 'Pinto Restaurant Lanta Old Town'],
      ['Jai Dee', '', 'Cucina thailandese con i tavoli nella sabbia, il classico di Klong Nin. “Jai dee” vuol dire di buon cuore.', 'Spiaggia di Klong Nin, sera', 'Jai Dee Klong Nin Koh Lanta'],
      ['Cook Kai', '', 'Una famiglia, prezzi bassi, porzioni grandi. Sulla strada e non sul mare, per questo costa meno.', 'Strada di Klong Nin', 'Cook Kai Klong Nin Koh Lanta'],
      ['Curry giallo con granchio', 'แกงปู', 'Il piatto del Sud: curcuma, cocco, peperoncino vero. Chiedetelo “phet nit noi”, poco piccante.', 'Dove c’è pesce esposto', 'southern Thai food Klong Nin Koh Lanta']
    ],
    mangiareNota: 'I nomi di Klong Nin vengono da una guida dell’isola di due anni fa: i posti in spiaggia cambiano gestione spesso. Il pesce esposto sul ghiaccio si paga a peso.',
    numero: ['18:20', 'Il tramonto a gennaio. Dalle 17:30 i bar mettono i cuscini sulla sabbia.'],
    attenti: [
      ['Scooter', 'Non lo prendete: senza la patente giusta l’assicurazione di solito non paga. Ci si muove in songthaew e tuk-tuk, oppure a piedi lungo la spiaggia.'],
      ['Tuk-tuk per il paese vecchio', 'Fissate andata, attesa e ritorno in un prezzo solo. Grab qui serve a poco.'],
      ['Bassa marea', 'Alcuni tratti di Klong Nin hanno scogli. Venerdì 8 l’acqua è alta verso le 11:30, quindi bagno la mattina; al tramonto è bassa.'],
      ['Contanti', 'Il Nature Beach vuole 8.432 baht in contanti.'],
      ['Meduse', 'Sono rare, ma ci sono. Se in spiaggia vi dicono di non entrare, non entrate; sulle punture aceto, mai acqua dolce.']
    ],
    quando: 'Mare la mattina, paese vecchio dalle 16, di nuovo in spiaggia per le 18.',
    pratico: [['Tempo', 'Quattro notti'], ['Paese vecchio', 'Due o tre ore, pranzo compreso'], ['Mercato', 'Nel paese vecchio sabato e domenica, più quello della domenica mattina, 8-11. Di venerdì è solo tranquillo'], ['Se domenica saltate la grotta', 'Andate al paese vecchio quel giorno: c’è il mercato'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Avete corso per dieci giorni. Qui l’unica cosa da non perdere è il tramonto, e ne avete quattro.'
  },

  rok: { segno: 'mare',
    nome: 'Koh Rok', sotto: 'due isole e un canale', th: 'เกาะรอก', zona: 'Il Sud', foto: 'mare', giorno: 9,
    maps: 'Koh Rok',
    cosa: 'Due isole quasi attaccate, con in mezzo un canale d’acqua bassa.',
    testo: [
      'Sono ventisei chilometri a sud di Lanta, dentro il parco nazionale, e non ci abita nessuno a parte i guardiaparco. Si chiamano Rok Nai e Rok Nok, “quella dentro” e “quella fuori”, e le separa un canale di 250 metri.',
      'Il corallo comincia a pochi metri da riva e sta quasi tutto a cinque metri di profondità: maschera e pinne bastano. L’acqua è limpida perché non ci sono né fiumi né paesi vicini. Le isole restano chiuse da metà maggio a metà novembre per far riposare il fondale.',
      'Quasi tutte le gite abbinano Koh Haa, cinque scogli con una laguna in mezzo dove vengono i sub di tutta la zona.'
    ],
    cercalo: [
      ['I varani', 'Lucertoloni lunghi un metro e più che girano tra i tavoli all’ora di pranzo. Vogliono il pollo, non voi. Non dategli da mangiare.'],
      ['Nemo', 'Il pesce pagliaccio esce dall’anemone per affrontarvi. È grande come un dito e non ha paura di niente.'],
      ['Il pappagallo che sgranocchia', 'Mettete la testa sotto e ascoltate: il rumore secco sono i pesci pappagallo che mordono il corallo. Lo digeriscono, e quello che resta è la sabbia bianca.'],
      ['Le vongole giganti', 'Incastrate nel corallo, con le labbra blu o verdi. Si chiudono se ci passate sopra e fate ombra.']
    ],
    numero: ['250 m', 'Il canale tra le due isole: il punto più fotografato, visto dalla barca'],
    attenti: [
      ['Crema solare', 'Nei parchi marini sono vietate quelle con ossibenzone e octinoxate, che danneggiano i coralli: la multa arriva a 100.000 baht. Meglio una maglietta a maniche lunghe.'],
      ['Schiena', 'È il giorno in cui ci si scotta: ore a faccia in giù, e non si sente.'],
      ['Con la maschera', 'Non si sta in piedi sul corallo e non si tocca nulla.'],
      ['Mare mosso', 'Se il vento gira cancellano. Prenotate due giorni prima e chiedete il rimborso, così avete domenica di riserva.'],
      ['Sabato', 'Il 9 è la festa dei bambini in Thailandia: può esserci più gente del solito.']
    ],
    quando: 'Vi prendono in hotel tra le 7:30 e le 8:40, secondo la zona. L’acqua è alta verso mezzogiorno.',
    pratico: [['Prezzo', '1.500-1.900 baht, pranzo compreso'], ['Tempo', 'Sette ore e mezza'], ['Parco', '400 baht a testa in più, in contanti, secondo chi vende le gite. Il listino del parco dice 200'], ['Barca', 'Motoscafo, un’ora scarsa. La barca a coda lunga ne impiega due ed è sconsigliata'], ['Compreso di solito', 'Trasporto dall’hotel, maschera, pinne da chiedere, pranzo, assicurazione'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Se fate una gita sola in mare, è questa.'
  },

  mook: { segno: 'barca',
    nome: 'Koh Mook', sotto: 'la grotta di smeraldo', th: 'ถ้ำมรกต เกาะมุก', zona: 'Il Sud', foto: 'barca', giorno: 10,
    maps: 'Emerald Cave Koh Mook',
    cosa: 'Si nuota al buio in una galleria e si sbuca su una spiaggia chiusa tra le rocce.',
    testo: [
      'In thailandese si chiama Tham Morakot, grotta di smeraldo. Si entra a nuoto da un buco nella scogliera, con il giubbotto, in fila dietro a una guida con la torcia. Sono ottanta metri, e a metà non si vede più niente: si sente solo l’acqua che sbatte e gli altri che ridono.',
      'Poi c’è una curva, una luce verde, e si sbuca in un pozzo di roccia alto decine di metri con una spiaggia bianca, gli alberi e il cielo sopra. Da fuori nessuno direbbe che esiste. Raccontano che ci nascondessero il bottino i pirati, ma è una leggenda. Chi ci veniva davvero, prima del parco, erano i raccoglitori di nidi di rondine.',
      'Le gite si chiamano “quattro isole” e intorno alla grotta mettono un pranzo in spiaggia a Koh Ngai o a Koh Kradan, e un’ora di maschera.'
    ],
    cercalo: [
      ['Il verde', 'Viene dal sole che entra dall’alto e rimbalza sulla sabbia. Spegnete la torcia un momento prima dell’uscita.'],
      ['Koh Kradan', 'Sabbia chiarissima e fondale basso. Alcuni giri ci pranzano, altri no: guardate il programma prima di scegliere la barca.'],
      ['Le pareti', 'Alzate la testa: dentro al pozzo crescono alberi veri, aggrappati alla roccia a venti metri.']
    ],
    numero: ['80 m', 'A nuoto e quasi tutti al buio'],
    attenti: [
      ['Domenica 10 la marea è alta alle 12:20', 'Con l’acqua alta l’ingresso si chiude. La finestra buona è la mattina presto, fin verso le 10: scegliete il motoscafo, e chiedete a che ora entrano nella grotta. Se dicono mezzogiorno, lasciate perdere. L’ora l’ho ricavata io dalla tabella delle maree: quella vera la sa il barcaiolo.'],
      ['Chi decide', 'Il barcaiolo, sul posto, guardando le onde. Può dire di no, e ha ragione lui.'],
      ['Folla', 'Dalle 9 arrivano tutte le barche, e le guide fanno entrare gruppi di quaranta alla volta.'],
      ['Se il buio non fa per voi', 'Si può restare in barca senza problemi: non è per tutti e nessuno ci fa caso.'],
      ['Telefono', 'Solo in una custodia stagna legata al collo.']
    ],
    quando: 'La prima barca possibile. Decidete la sera del 9, guardando il mare.',
    pratico: [['Prezzo', 'Motoscafo 1.700 baht circa'], ['Tempo', 'Dalle 9 alle 16'], ['Parco', '200 baht a testa, in contanti, quasi mai compresi'], ['Barca', 'Motoscafo 40 minuti, coda lunga un’ora e mezza e meno cara'], ['Orari della marea', 'Bassa alle 6:12, alta alle 12:20, bassa alle 18:07. Tabella per Koh Lanta'], ['Controllato', '19 dicembre 2026']],
    insomma: 'Bella davvero, ma solo se si entra presto. Se l’ora non torna, spiaggia la mattina e mercato nel paese vecchio: non è un ripiego.'
  },
};

/* foto: p = pagina intera, d = a destra, s = a sinistra */
const GIORNI = [
  { n: 27, m: 'dic', g: 'Domenica', foto: 'volo', mappa: 'volo', titolo: 'Si parte', frase: 'Due voli: stanotte fino a Delhi, domani da Delhi a Bangkok.', tz: 'Europe/Rome', oltre: ['bkk', 'Bangkok, domani', 28], tappe: [
    { t: '17:05', pren: 'malpensa', s: 'treno', nome: 'Il treno per Malpensa', txt: 'Da Milano Porta Garibaldi, 43 minuti. Si scende al terminal 1.', maps: 'Milano Porta Garibaldi' },
    { t: '18:00', pren: 'ai138', p: 'mxp', s: 'aereo', nome: 'Malpensa, terminal 1', txt: 'Il check-in è già fatto, ma passate dal banco entro le 19:40: valigie dirette a Bangkok e la carta d’imbarco del secondo volo. Con voi passaporto e TDAC.', maps: 'Malpensa Airport Terminal 1' },
    { t: '20:55', pren: 'ai138', da: 'mxp', p: 'del', s: 'aereo', nome: 'Air India 138 per Delhi', txt: 'Una notte in volo. Si arriva domani alle 10:25, ora indiana: quattro ore e mezza avanti. Alle 12:20 c’è il secondo volo, per Bangkok.' } ] },
  { n: 28, m: 'dic', g: 'Lunedì', foto: 'notte-bangkok', mappa: 'banglamphu', titolo: 'Bangkok', frase: 'Si cambia aereo a Delhi, e la sera il primo piatto di noodles a Bangkok.', tappe: [
    { t: '10:25', bk: '11:55', mappa: 'volo', p: 'del', s: 'aereo', nome: 'Delhi, si cambia aereo', txt: 'Ora indiana. Avete 1 ora e 55, sempre al terminal 3: seguite “International transfers”, passate il controllo di sicurezza e andate al gate.' },
    { t: '12:20', bk: '13:50', pren: 'ai2332', mappa: 'volo', da: 'del', p: 'bkk', s: 'aereo', nome: 'Air India 2332 per Bangkok', txt: 'Ora indiana. Quattro ore e 20 di volo, si atterra alle 18:10. A Bangkok è un’ora e mezza più tardi.' },
    { t: '18:10', pren: 'tdac', mappa: 'volo', p: 'bkk', s: 'aereo', nome: 'Bangkok, Suvarnabhumi', txt: 'Al controllo mostrate passaporto e TDAC, la carta d’arrivo. Dopo prelevate un po’ di baht. Poi taxi dalla fila ufficiale al piano 1, oppure Grab.', maps: 'Suvarnabhumi Airport' },
    { t: '20:00', pren: 'siri', p: 'siri2', s: 'letto', nome: 'Siri Oriental', txt: 'L’hotel, a Banglamphu. Quattro notti con colazione.', maps: 'Siri Oriental Bangkok 120 Bunsiri Road', come: 'driving', foto: ['khaosan-2', 'd', 'Khao San è a otto minuti a piedi.'] },
    { t: '21:00', p: 'rambuttri', s: 'cibo', nome: 'Cena sotto casa', txt: 'Soi Rambuttri e Phra Athit: banchi di noodles e bar sotto gli alberi. Poi a letto, domani si comincia presto.', maps: 'Soi Rambuttri Bangkok', come: 'walking' } ] },
  { n: 29, m: 'dic', g: 'Martedì', foto: 'arun-notte', mappa: 'templi', titolo: 'I templi', frase: 'Tre templi sul fiume, un massaggio, la cena in piedi a Chinatown. E se ne avete ancora, si balla.', tappe: [
    { t: '08:00', p: 'siri2', s: 'letto', nome: 'Si va a piedi', txt: 'Un quarto d’ora dall’hotel, lungo il grande prato di Sanam Luang. Pantaloni lunghi.', maps: 'Grand Palace Bangkok', come: 'walking' },
    { t: '08:30', p: 'palazzo', luogo: 'palazzo', txt: 'Appena aprono. Si comincia dal tempio, poi i cortili del palazzo.', foto: ['guardiano', 'd', 'Dodici di questi, alti cinque metri, fanno la guardia alle porte.'] },
    { t: '11:00', p: 'watpho', luogo: 'watpho', txt: 'Il Buddha lungo 46 metri. Prendete subito il numero per il massaggio.', foto: ['watpho', 'p', ''] },
    { t: '13:15', p: 'thatien', s: 'cibo', nome: 'Pranzo a Tha Tien', txt: 'I vicoli tra il Wat Pho e il molo. Qui apro Maps sui posti aperti adesso, con i voti.', cerca: 'restaurants open now near Tha Tien Bangkok', foto: ['arun-vicolo', 's', 'In fondo al vicolo si vede già la torre.'] },
    { t: '16:15', p: 'thatien', s: 'barca', nome: 'Il traghetto', txt: 'Dal molo di Tha Tien, 5 baht. Attraversa in tre minuti.', maps: 'Tha Tien Pier', come: 'walking' },
    { t: '16:30', p: 'arun', luogo: 'arun', txt: 'La torre di piatti rotti. Alle 17:30 si torna sull’altra riva.' },
    { t: '18:00', p: 'thatien', s: 'mare', nome: 'Il tramonto, da questa parte', txt: 'Il sole scende dietro il Wat Arun: la vista è da Tha Tien, sul lungofiume o da un bar sui tetti.', maps: 'Tha Tien Bangkok riverside', come: 'walking', foto: ['arun', 'p', ''] },
    { t: '19:00', p: 'mangkon', luogo: 'yaowarat', txt: 'Due fermate di metropolitana, da Sanam Chai a Wat Mangkon. Si mangia un piatto per banco. Per tornare, taxi o Grab: un quarto d’ora.', foto: ['cuoco', 'd', 'Fiamma viva, un piatto ogni due minuti.'] },
    { t: '22:30', s: 'festa', nome: 'Underground Circuit, se vi va', txt: 'Facoltativa: si decide sul posto. Una serata sola al DUAL, club sotterraneo di Silom, dalle 21 fino a tardi: 700 baht, dai 20 anni. Prima si passa in hotel per doccia e cambio. Con voi il passaporto originale, e si torna in Grab.', maps: 'Trinity Complex Silom Bangkok', come: 'driving', link: ['Biglietti', 'https://megatix.in.th/events/sinland-rgb-bkk-underground-circuit'] } ] },
  { n: 30, m: 'dic', g: 'Mercoledì', foto: 'muay', mappa: 'scelta', titolo: 'A scelta', frase: 'Si dorme. Poi tre idee, da scegliere al momento, e alle 18 la Muay Thai.', tappe: [
    { t: '10:30', p: 'siri2', s: 'letto', nome: 'Si sceglie', txt: 'A colazione: ce ne stanno bene due. La coppia più bella è Talat Noi e Wat Saket. Se serve lo zainetto, MBK al posto di Talat Noi. Quella che resta fuori si recupera domani dopo i canali.' },
    { t: '11:00', p: 'talatnoi', luogo: 'talatnoi', txt: 'Prima idea: vicoli, officine, murales e pranzo nel vecchio quartiere cinese sul fiume.' },
    { t: '14:00', s: 'auto', nome: 'MBK, i negozi', txt: 'Seconda idea: otto piani di negozi con l’aria condizionata, per lo zainetto e le cose che mancano. Aperto 10-22. Poi al molo di Hua Chang, dieci minuti a piedi, si prende il battello sul canale: 15-25 baht, si scende al capolinea Phanfa, sotto il Wat Saket.', maps: 'MBK Center Bangkok', come: 'transit' },
    { t: '16:00', p: 'watsaket', luogo: 'watsaket', txt: 'Terza idea: si sale sul Monte d’Oro e si vede la città dall’alto. Un’ora, poi a piedi in hotel.' },
    { t: '17:10', p: 'siri2', s: 'letto', nome: 'In hotel', txt: 'Doccia e cambio. Si riparte alle 17:40: da mangiare c’è dentro lo stadio.' },
    { t: '18:00', pren: 'muay', p: 'rajadamnern', luogo: 'muay', txt: 'Dieci minuti di taxi dall’hotel. Settore 11, posto libero: chi arriva prima sceglie. I più forti sono a metà serata.' } ] },
  { n: 31, m: 'dic', g: 'Giovedì', foto: 'khaosan', mappa: 'banglamphu', titolo: 'Capodanno', frase: 'Un giorno lento, perché la notte sarà lunga.', tappe: [
    { t: '10:00', p: 'thachang', luogo: 'thonburi', txt: 'Barca a coda lunga tra le case sull’acqua.', foto: ['canale', 'd', 'Il motore è quello di un camion.'] },
    { t: '15:00', p: 'siri2', s: 'letto', nome: 'Massaggio e niente altro', txt: 'Vicino all’hotel ce n’è uno ogni cinquanta metri.', cerca: 'thai massage near Bunsiri Road Bangkok' },
    { t: '19:30', s: 'cibo', nome: 'La cena importante', txt: 'In un posto da cui si torni a piedi: dopo le 22 non si trova un taxi.' },
    { t: '22:30', p: 'khaosan', luogo: 'khaosan', txt: 'Mezzanotte in mezzo alla strada, o sul fiume al parco Santichaiprakan: il comune ha in programma i fuochi.' } ] },
  { n: 1, m: 'gen', g: 'Venerdì', foto: 'radici', mappa: 'ayutthaya', titolo: 'Ayutthaya', frase: 'Le rovine nel pomeriggio, e il treno di notte verso le montagne.', vista: { paese: [50, 320] }, tappe: [
    { t: '11:30', pren: 'siri', s: 'auto', nome: 'Si lascia l’hotel', txt: 'Con gli zaini. Treno o auto fino alla stazione di Ayutthaya, circa un’ora e mezza.', maps: 'Ayutthaya Railway Station' },
    { t: '13:00', p: 'staz-ayu', s: 'treno', nome: 'Stazione di Ayutthaya', txt: 'Si lasciano gli zaini qui: stasera si riparte da questa stazione. Chiedete del deposito; se è chiuso, li porta il tuk-tuk.', maps: 'Ayutthaya Railway Station' },
    { t: '13:30', p: 'mahathat', s: 'cibo', nome: 'Pranzo da Pa Lek', txt: 'Boat noodles, la zuppa scura che si vendeva dalle barche, in ciotole piccole: tre o quattro a testa. Davanti al Wat Mahathat, chiude alle 17.', maps: 'ก๋วยเตี๋ยวเรือป้าเล็ก อยุธยา', come: 'driving' },
    { t: '14:30', p: 'mahathat', luogo: 'ayutthaya', txt: 'Si comincia dal Wat Mahathat. Un tuk-tuk per tutto il pomeriggio, 600-1.000 baht.', foto: ['ayutthaya-2', 'd', 'Wat Yai Chai Mongkhon.'] },
    { t: '17:15', p: 'chaiwat', s: 'tempio', nome: 'Tramonto al Wat Chaiwatthanaram', txt: 'L’ultimo tempio, sul fiume. Il sole scende verso le 18, e alle 18:30 chiude.', maps: 'Wat Chaiwatthanaram', come: 'driving' },
    { t: '19:00', s: 'cibo', nome: 'Cena sul fiume', txt: 'Gamberi di fiume alla griglia, a peso. Sul treno si mangia poco e male: partite con la pancia piena e una bottiglia d’acqua.', cerca: 'riverside restaurant open now Ayutthaya' },
    { t: '20:40', pren: 'treno', p: 'staz-ayu', s: 'treno', nome: 'Di nuovo in stazione', txt: 'Mezz’ora di anticipo: si riprendono gli zaini e si chiede il binario. Il treno si ferma poco.', maps: 'Ayutthaya Railway Station', come: 'driving' },
    { t: '21:09', pren: 'treno', mappa: 'paese', da: 'staz-ayu', p: 'chediluang', luogo: 'treno', txt: 'Carrozza 10, cuccette 5, 6 e 7. Si arriva a Chiang Mai domani alle 8:45.', foto: ['treno', 'p', ''] } ] },
  { n: 2, m: 'gen', g: 'Sabato', foto: 'chiangmai-2', mappa: 'chiangmai', titolo: 'Chiang Mai', frase: 'Ci si sveglia in montagna. Templi di legno e oro, e il mercato del sabato.', tappe: [
    { t: '08:45', pren: 'chedi', p: 'staz-cnx', s: 'treno', nome: 'Arrivo a Chiang Mai', txt: 'Dalla stazione a Chedi Home, accanto alla città vecchia: si lasciano gli zaini e si esce.', maps: 'Chedi Home Chiang Mai', come: 'driving' },
    { t: '10:30', p: 'phrasingh', luogo: 'chiangmai', txt: 'Wat Phra Singh e Wat Chedi Luang, a piedi.', foto: ['luang', 's', 'Wat Chedi Luang, senza la cima dal Cinquecento.'] },
    { t: '12:30', s: 'cibo', nome: 'Khao soi da Khun Yai', txt: 'Il piatto del Nord, sotto gli alberi di un cortile. Chiude alle 14 e finisce prima, e domani è chiuso.', maps: 'Khao Soi Khun Yai Chiang Mai', come: 'walking' },
    { t: '14:00', pren: 'chedi', s: 'letto', nome: 'In camera', txt: 'È pronta dalle 13. Doccia e piscina: il mercato comincia verso sera.', maps: 'Chedi Home Chiang Mai', come: 'walking' },
    { t: '18:00', p: 'wualai', s: 'cibo', nome: 'Mercato di Wualai', txt: 'La via degli argentieri, chiusa alle auto ogni sabato.', maps: 'Wualai Walking Street', come: 'walking', foto: ['lanterne', 'p', ''] } ] },
  { n: 3, m: 'gen', g: 'Domenica', foto: 'suthep', mappa: 'suthep', titolo: 'Doi Suthep', frase: 'Si sale nel bosco come i monaci, fino al tempio d’oro.', tappe: [
    { t: '07:30', p: 'suthep', luogo: 'suthep', txt: 'Auto fino all’inizio del sentiero, poi circa due ore e mezza di salita con la sosta al Wat Pha Lat.', foto: ['suthep-2', 'd', 'In cima, dopo 306 gradini.'] },
    { t: '11:30', p: 'suthep', s: 'auto', nome: 'Si scende', txt: 'In songthaew, il pick-up rosso con le panche: 60-80 baht a testa fino alla città vecchia. Si pranza lì.' },
    { t: '14:00', s: 'letto', nome: 'Pomeriggio libero', txt: 'Piscina da Chedi Home, un caffè, un massaggio.' },
    { t: '18:00', s: 'cibo', nome: 'Mercato della domenica', txt: 'Tutta la via centrale della città vecchia. Si mangia nei cortili dei templi.', maps: 'Sunday Walking Street Chiang Mai', come: 'walking' } ] },
  { n: 4, m: 'gen', g: 'Lunedì', foto: 'karen', mappa: 'inthanon', titolo: 'Tra i karen', frase: 'Cascate, bosco, caffè, e una notte in una casa di legno.', tappe: [
    { t: '08:00', pren: 'motho', s: 'auto', nome: 'L’auto di Motho', txt: 'Vi viene a prendere da Chedi Home: l’ora va fissata con lui. Circa due ore, gli zaini vengono con voi.' },
    { t: '11:00', p: 'phadok', luogo: 'karen', txt: 'Il sentiero di Pha Dok Siew con la guida, poi il villaggio e il caffè.' },
    { t: '18:30', pren: 'motho', p: 'maeklang', s: 'cibo', nome: 'Cena da Motho', txt: 'La cucina chiude alle 20, e domani ci si alza prima dell’alba.' } ] },
  { n: 5, m: 'gen', g: 'Martedì', foto: 'inthanon', mappa: 'inthanon', titolo: 'Sopra le nuvole', frase: 'L’alba sulla montagna più alta, e a pranzo la zuppa migliore del Nord.', tappe: [
    { t: '04:45', pren: 'motho', p: 'maeklang', s: 'auto', nome: 'Si parte col buio', txt: 'In auto con Motho, zaini compresi: stanotte si dorme a Chiang Mai. Fissate l’ora con lui la sera prima.' },
    { t: '05:15', p: 'kewmaepan', luogo: 'inthanon', txt: 'Si arriva col buio per stare davanti in fila. L’alba dal belvedere sulla strada, poi il sentiero, che apre alle 6.' },
    { t: '09:00', p: 'pagode', s: 'tempio', nome: 'La vetta e le pagode', txt: '2.565 metri. Il cartello è nel bosco, la vista è dalle pagode.', maps: 'Royal Pagodas Doi Inthanon', foto: ['pagode', 'p', ''] },
    { t: '11:00', p: 'pagode', s: 'auto', nome: 'Si torna a Chiang Mai', txt: 'Due ore d’auto con Motho. Chiedetegli di fermarsi da Lamduan Fa Ham, per pranzo.' },
    { t: '13:00', s: 'cibo', nome: 'Khao soi, secondo giro', txt: 'Da Lamduan Fa Ham, che lo fa dal 1943. Chiude verso le 16.', maps: 'Khao Soi Lamduan Fa Ham', come: 'driving', foto: ['khaosoi', 'p', ''] },
    { t: '14:30', pren: 'triple', s: 'letto', nome: 'Triple Palms House', txt: 'A due minuti da Chedi Home. Domani si parte alle 6.', maps: 'Triple Palms House Chiang Mai', come: 'driving' },
    { t: '18:30', s: 'cibo', nome: 'Porta nord', txt: 'Banchi di Chang Phuak, con lo stinco della signora col cappello da cowboy. A letto presto.', maps: 'ข้าวขาหมูช้างเผือก', come: 'walking' } ] },
  { n: 6, m: 'gen', g: 'Mercoledì', foto: 'sok', mappa: 'lago', titolo: 'Il lago', frase: 'Un volo, un’ora d’auto e una barca. Poi silenzio.', vista: { paese: [68, 524] }, tappe: [
    { t: '06:00', pren: 'airasia', mappa: 'paese', p: 'cnx', s: 'aereo', nome: 'Aeroporto di Chiang Mai', txt: 'Terminal 2. Valigia da 15 kg a testa.', maps: 'Chiang Mai International Airport', come: 'driving' },
    { t: '08:10', pren: 'airasia', mappa: 'paese', da: 'cnx', p: 'urt', s: 'aereo', nome: 'Volo per Surat Thani', txt: 'Thai AirAsia FD5420, si atterra alle 10.' },
    { t: '10:00', mappa: 'paese', p: 'urt', s: 'aereo', nome: 'Surat Thani', txt: 'Si ritirano le valigie, poi bancomat: 7.335 baht di saldo e 900 per il parco.' },
    { t: '10:45', mappa: 'paese', da: 'urt', p: 'diga', s: 'auto', nome: 'Auto per il lago', txt: 'Circa un’ora, fino a Keeree @Chiewlarn. Non si parte dopo le 10:45: la barca è alle 12.' },
    { t: '11:45', pren: 'keereetara', p: 'diga', s: 'letto', nome: 'Keeree @Chiewlarn', txt: 'L’hotel a terra dove vi aspettano, entro le 12. Saldo e tassa del parco si pagano qui.', maps: 'https://maps.app.goo.gl/umBDPJ8QB7UVHYqu5' },
    { t: '12:00', pren: 'keereetara', p: 'diga', luogo: 'sok', txt: 'Barca per Keereetara, pranzo, le rocce di Guilin, tramonto e cena sull’acqua.', foto: ['sok-case', 'p', ''] } ] },
  { n: 7, m: 'gen', g: 'Giovedì', foto: 'sok-nebbia', mappa: 'lanta', titolo: 'Verso il mare', frase: 'Nebbia e gibboni all’alba, tramonto a Koh Lanta.', vista: { paese: [430, 222] }, tappe: [
    { t: '06:30', mappa: 'lago', p: 'diga', s: 'barca', nome: 'In barca nella nebbia', txt: 'Il giro dell’alba, poi la colazione.' },
    { t: '09:00', pren: 'keereetara', mappa: 'lago', p: 'diga', s: 'barca', nome: 'Si torna a terra', txt: 'Check-out e barca, un’ora circa. A terra si sale in auto.' },
    { t: '10:00', mappa: 'paese', da: 'diga', p: 'nature', s: 'auto', nome: 'Auto per Koh Lanta', txt: 'Circa quattro ore e mezza, traghetto compreso.', maps: 'Nature Beach Resort Koh Lanta', come: 'driving' },
    { t: '15:00', pren: 'nature', p: 'nature', luogo: 'lanta', txt: 'La camera è vista giardino, la spiaggia di Klong Nin è davanti alla reception. Prenotate subito la gita a Koh Rok del 9.', foto: ['tramonto', 'p', ''] } ] },
  { n: 8, m: 'gen', g: 'Venerdì', foto: 'palma', mappa: 'lanta', titolo: 'Niente', frase: 'Il giorno di riposo che vi siete guadagnati.', tappe: [
    { t: '10:00', p: 'nature', s: 'mare', nome: 'Spiaggia', txt: 'Klong Nin, davanti all’hotel. L’acqua è alta verso le 11:30, il momento del bagno.' },
    { t: '16:00', p: 'lantaold', s: 'letto', nome: 'Il paese vecchio', txt: 'Case di teak su palafitte, sul lato est.', maps: 'Lanta Old Town', come: 'driving' },
    { t: '18:15', p: 'nature', s: 'cibo', nome: 'Un bar sulla sabbia', txt: 'Il sole scende nel mare, proprio davanti.', cerca: 'beach bar Klong Nin Koh Lanta' } ] },
  { n: 9, m: 'gen', g: 'Sabato', foto: 'mare', mappa: 'isole', titolo: 'Koh Rok', frase: 'Maschera, pinne, e il mare più limpido della zona.', tappe: [
    { t: '08:00', p: 'rok', luogo: 'rok', txt: 'Vi prendono in hotel tra le 7:30 e le 8:40: l’ora la dà chi vende la gita.' },
    { t: '18:00', p: 'nature', s: 'cibo', nome: 'Cena a Klong Nin', txt: 'Pesce alla griglia, a piedi dalla camera.', cerca: 'seafood restaurant Klong Nin Koh Lanta' } ] },
  { n: 10, m: 'gen', g: 'Domenica', foto: 'barca', mappa: 'isole', titolo: 'La grotta', frase: 'Koh Mook, oppure ancora spiaggia. Si decide la sera prima.', tappe: [
    { t: '08:30', p: 'grotta', luogo: 'mook', txt: 'L’alta marea è alle 12:20 e chiude l’ingresso: va bene solo una barca che entri nella grotta entro le 10 circa.' },
    { t: '16:30', pren: 'vietjet', s: 'aereo', nome: 'Check-in VietJet', txt: 'Si apre ora quello online per il volo di domani: scegliete i posti vicini.' } ] },
  { n: 11, m: 'gen', g: 'Lunedì', foto: 'riva', mappa: 'krabi', titolo: 'Ultimo bagno', frase: 'Mare la mattina, la sera già a Bangkok.', vista: { paese: [290, 340], krabi: [10, 474] }, tappe: [
    { t: '08:30', p: 'nature', s: 'mare', nome: 'L’ultimo bagno', txt: 'Klong Nin, prima di chiudere gli zaini.' },
    { t: '11:00', pren: 'nature', p: 'nature', s: 'letto', nome: 'Check-out', txt: 'La camera va liberata entro le 11:30. Gli zaini restano alla reception fino all’auto.' },
    { t: '12:00', da: 'nature', p: 'krabi', s: 'auto', nome: 'Auto per Krabi', txt: 'Due ore e mezza o tre, col traghetto.', maps: 'Krabi International Airport', come: 'driving' },
    { t: '14:45', p: 'krabi', s: 'aereo', nome: 'Aeroporto di Krabi', txt: 'Il check-in l’avete fatto ieri: si consegnano le valigie e si mangia qualcosa.', maps: 'Krabi International Airport' },
    { t: '16:30', pren: 'vietjet', mappa: 'paese', da: 'krabi', p: 'bkk', s: 'aereo', nome: 'VietJet 343 per Bangkok', txt: 'Si atterra alle 17:55 a Suvarnabhumi.' },
    { t: '19:00', mappa: 'paese', p: 'bkk', s: 'letto', nome: 'Hotel dell’aeroporto', txt: 'A letto presto: sveglia alle 4:30.', maps: 'Suvarnabhumi Airport' } ] },
  { n: 12, m: 'gen', g: 'Martedì', foto: 'ritorno', mappa: 'volo', titolo: 'A casa', frase: 'Diciassette giorni dopo.', tappe: [
    { t: '05:00', pren: 'ai2333', p: 'bkk', s: 'aereo', nome: 'Check-in', txt: 'A piedi dall’hotel.' },
    { t: '07:55', pren: 'ai2333', da: 'bkk', p: 'del', s: 'aereo', nome: 'Air India 2333 per Delhi', txt: 'Si arriva alle 11:00, ora indiana. Poi 2 ore e 25 per cambiare, sempre al terminal 3.' },
    { t: '13:25', bk: '14:55', pren: 'ai137', da: 'del', p: 'mxp', s: 'aereo', nome: 'Air India 137 per Malpensa', txt: 'Ora indiana. Si atterra alle 19:25, al terminal 1.' } ] }
];

const BIGLIETTI = [
  { id: 'malpensa', avviso: 'Un codice a testa, da mostrare al controllore dal telefono.', g: 27, d: '27 dic', tipo: 'Treno', da: 'Porta Garibaldi', oda: '17:05', a: 'Malpensa', oa: '17:48', chi: 'Trenord 2962', note: 'Prima classe, posto libero. Si scende al terminal 1.', k: 'malpensa', maps: 'Milano Porta Garibaldi',
    righe: [['Partenza', 'Milano Porta Garibaldi'], ['Arrivo', 'Malpensa, terminal 1'], ['Posti', 'Prima classe, senza numero'], ['Da pagare', 'Niente']],
    sul: [['Non si timbra', 'Il biglietto si convalida da solo alla partenza del treno.'],
      ['Se volete un altro treno', 'Si cambia dal link nella mail di Trenitalia, prima della partenza. Ce l’ha Edoardo.']] },
  { id: 'ai138', carta: 'Apri la carta d’imbarco', avviso: 'Sotto c’è anche il biglietto.', g: 27, d: '27 dic', tipo: 'Volo', da: 'Malpensa', oda: '20:55', a: 'Delhi', oa: '10:25', chi: 'Air India 138', note: 'Terminal 1. Arrivo il giorno dopo, ora indiana.', k: 'airindia', maps: 'Malpensa Airport Terminal 1',
    righe: [['Valigie al banco', 'Entro le 19:40'], ['Imbarco', '19:55, il gate chiude alle 20:35'], ['Terminal', '1, si arriva al 3'], ['Posti', 'Edoardo 40E, Nico 40D, Stefano 40F'], ['Bagaglio', 'Una valigia a testa, e 7 kg a mano']],
    sul: [['Al banco', 'Passaporto e carta d’imbarco. Chiedete che le valigie vadano dirette a Bangkok, sull’etichetta c’è scritto BKK, e fatevi dare la carta d’imbarco del secondo volo.'],
      ['Se parte in ritardo', 'I due voli sono sullo stesso biglietto: se perdete il secondo, è Air India che deve trovarvene un altro. Andate al suo banco dei voli in coincidenza, a Delhi.']] },
  { id: 'ai2332', carta: 'Apri la conferma', avviso: 'Non è ancora la carta d’imbarco: quella la danno al banco di Malpensa.', g: 28, d: '28 dic', tipo: 'Volo', da: 'Delhi', oda: '12:20', a: 'Bangkok', oa: '18:10', chi: 'Air India 2332', note: '1 ora e 55 per cambiare aereo.', k: 'airindia',
    righe: [['Terminal', '3, lo stesso dove arrivate'], ['Imbarco', '11:20, il gate chiude alle 12:00'], ['Durata', '4 ore e 20'], ['Posti', 'Edoardo 27F, Nico 28E, Stefano 26F'], ['Arrivo', 'Suvarnabhumi']],
    sul: [['Appena scesi', 'Seguite “International transfers”. C’è un controllo di sicurezza: prima quello, poi il resto.'],
      ['Se le valigie non arrivano', 'Prima di uscire dalla sala, al banco dei bagagli smarriti: fatevi dare il foglio con il numero di pratica e lasciate l’indirizzo dell’hotel.']] },
  { id: 'tdac', carta: 'Apri il TDAC', avviso: 'Uno a testa, insieme al passaporto.', g: 28, d: '28 dic', tipo: 'Ingresso', da: 'TDAC, la carta d’arrivo', chi: 'Già compilata, per tutti e tre', note: 'Si mostra col passaporto al controllo di Bangkok.', k: 'tdac',
    righe: [['Arrivo', 'Lunedì 28 dicembre'], ['Da pagare', 'Niente']],
    sul: [['Se c’è un dato da cambiare', 'Si corregge gratis dal sito, prima di entrare in Thailandia: servono il numero della carta e la data di nascita.', 'https://tdac.immigration.go.th/arrival-card/', 'Apri il sito']] },
  { id: 'siri', g: 28, d: '28 dic', fino: '4 notti', tipo: 'Hotel', da: 'Siri Oriental', chi: 'Banglamphu, Bangkok', note: 'Tripla con colazione, già pagata.', k: 'siri', booking: 1, maps: 'Siri Oriental Bangkok 120 Bunsiri Road', tel: '+6626222935',
    righe: [['Arrivo', 'Lunedì 28, dalle 14'], ['Partenza', 'Venerdì 1, entro le 12'], ['Camera', 'Tripla Deluxe, con colazione'], ['Da pagare', 'Niente'], ['Indirizzo', '120 Bunsiri Road, San Chao Pho Suea, Phra Nakhon, Bangkok 10200'], ['Telefono', '+66 2 622 2935']],
    sul: [['Per il taxi', 'Nell’app cercate l’indirizzo, non il nome: fino a poco fa si chiamava The Warehouse.'],
      ['A piedi', 'Khao San a 8 minuti, il Wat Pho a 16, la metropolitana di Sam Yot a 15.'],
      ['L’ultimo giorno', 'Gli orari di arrivo e partenza vengono dai siti di prenotazione, non dalla nostra ricevuta: chiedete conferma al banco.']] },
  { id: 'muay', avviso: 'All’ingresso fate leggere il codice dal telefono, uno a testa.', g: 30, d: '30 dic', tipo: 'Muay Thai', da: 'Rajadamnern', chi: 'Terza classe, settore 11', note: 'Dalle 18 alle 21:30. Posto libero, già pagato.', k: 'muay', maps: 'Rajadamnern Boxing Stadium',
    righe: [['Inizio', 'Mercoledì 30, alle 18'], ['Fine', '21:30'], ['Posti', 'Terza classe, settore 11, senza numero'], ['Da pagare', 'Niente'], ['Da mangiare', 'Dentro lo stadio']],
    sul: [['Un codice a testa', 'I tre biglietti sono tutti a nome di Nico. Ognuno mostra il suo, e conviene entrare insieme.'],
      ['Il posto', 'Non è assegnato: prima arrivate, meglio scegliete. Puntate al centro della gradinata.'],
      ['Se cambiate idea', 'Non si rimborsano, a meno che annullino la serata.']] },
  { id: 'treno', avviso: 'Sul treno il biglietto va mostrato stampato: questa è la copia di riserva.', g: 1, d: '1 gen', tipo: 'Treno', da: 'Ayutthaya', oda: '21:09', a: 'Chiang Mai', oa: '08:45', chi: 'Treno 13, carrozza 10', note: 'Cuccette 5, 6 e 7. Portate i biglietti stampati.', k: 'treno', maps: 'Ayutthaya Railway Station', tel: '1690', chiama: 'Chiama le ferrovie',
    righe: [['In stazione', 'Alle 20:40'], ['Carrozza', '10, seconda classe'], ['Cuccette', 'Stefano 5 sopra, Nico 6 sotto, Edoardo 7 sopra'], ['Da pagare', 'Niente']],
    sul: [['Il biglietto di carta', 'Il controllore lo vuole stampato. Ognuno ha il suo, col proprio nome: passaporto a portata di mano.']] },
  { id: 'chedi', g: 2, d: '2 gen', fino: '2 notti', tipo: 'Hotel', da: 'Chedi Home', chi: 'Accanto alla città vecchia, Chiang Mai', note: 'Tripla con colazione e piscina, già pagata.', k: 'chedi', booking: 1, maps: 'Chedi Home Chiang Mai', tel: '+6653232126',
    righe: [['Arrivo', 'Sabato 2, dalle 13 alle 22'], ['Partenza', 'Lunedì 4, dalle 7 alle 11'], ['Camera', 'Tripla Standard, con colazione'], ['Da pagare', 'Niente'], ['Indirizzo', '22/5 Chaiyaphum Road, Soi 1, Chang Moi, Chiang Mai 50200'], ['Telefono', '+66 53 232 126']],
    sul: [['Arrivate verso le 9', 'La camera è pronta dalle 13: lasciate gli zaini alla reception e uscite.'],
      ['Lunedì mattina', 'Motho passa a prendervi qui alle 8, e il banco fa i check-out dalle 7. Pagate gli extra la sera prima.']] },
  { id: 'motho', g: 4, d: '4 gen', fino: '1 notte', tipo: 'Casa', da: 'Motho Homestay', chi: 'Mae Klang Luang', note: 'Casa per tre con colazione, auto e giro. Lì si pagano 5.880 baht.', maps: 'Motho Homestay Mae Klang Luang', tel: '+66970163795', wa: '66970163795',
    righe: [['Arrivo', 'Lunedì 4, vi prende a Chedi Home. Contate sulle 8, da fissare con lui'], ['Partenza', 'Martedì 5, prima dell’alba'], ['Da pagare', '5.880 baht in contanti. Il totale è 8.400, e la caparra di 2.520 è pagata'], ['Comprende', 'Casa 3.000, giro con auto e guida 2.000, auto da Chiang Mai 1.700 e ritorno 1.700'], ['Prenotazione', 'Nessun numero: è confermata su WhatsApp con Nico'], ['Cucina', 'Dalle 7 alle 20'], ['Telefono', '+66 97 016 3795']],
    sul: [['Il giro del 5', 'Kew Mae Pan, la vetta, le due pagode, il mercato hmong e le cascate Wachirathan e Siritharn.'],
      ['Non compresi', 'Il biglietto del parco, quello delle pagode, la cena e la guida del 4 per Pha Dok Siew.'],
      ['Il rientro', 'Il 5 vi lascia a Chiang Mai. Chiedetegli di fermarsi da Lamduan Fa Ham per pranzo, poi a Triple Palms.']] },
  { id: 'triple', g: 5, d: '5 gen', fino: '1 notte', tipo: 'Hotel', da: 'Triple Palms House', chi: 'Città vecchia, Chiang Mai', note: 'Tre letti singoli, senza colazione.', k: 'triple', booking: 1, maps: 'Triple Palms House Chiang Mai', tel: '+66898015120',
    righe: [['Arrivo', 'Martedì 5, dalle 14 a mezzanotte'], ['Partenza', 'Mercoledì 6, a qualsiasi ora'], ['Camera', 'Deluxe con letti singoli'], ['Da pagare', 'Niente sul posto: 1.714 baht li prende Booking dalla carta'], ['Indirizzo', '21 Sriphum Road, Soi 1, Si Phum, Chiang Mai 50200'], ['Telefono', '+66 89 801 5120']],
    sul: [['Partite alle 6', 'La sera del 5 chiedete alla reception un’auto per le 6, oppure fissatela su Grab.'],
      ['Cambio di programma', 'Si cancella gratis fino al 30 dicembre.']] },
  { id: 'airasia', carta: 'Apri la conferma', avviso: 'Non è la carta d’imbarco: quella arriva col check-in.', g: 6, d: '6 gen', tipo: 'Volo', da: 'Chiang Mai', oda: '08:10', a: 'Surat Thani', oa: '10:00', chi: 'Thai AirAsia FD5420', note: 'Terminal 2. Valigia da 15 kg a testa.', k: 'airasia', maps: 'Chiang Mai International Airport',
    righe: [['In aeroporto', 'Poco dopo le 6'], ['Terminal', '2'], ['Posti', 'Edoardo 23D, Nico 23E, Stefano 23F'], ['Bagaglio', '15 kg in stiva, 7 kg a mano']],
    sul: [['A Surat Thani', 'Ritirate le valigie, poi bancomat in aeroporto: 7.335 baht di saldo e 900 per il parco. Servono al lago, dopo non contate di trovarne.']] },
  { id: 'keereetara', carta: 'Apri il voucher', g: 6, d: '6 gen', fino: '1 notte', tipo: 'Casa galleggiante', da: 'Keereetara', chi: 'Lago Cheow Lan', note: 'Ritrovo entro le 12 a terra, da Keeree @Chiewlarn. Saldo 7.335 baht, più 900 per il parco.', k: 'keereetara', maps: 'https://maps.app.goo.gl/umBDPJ8QB7UVHYqu5', tel: '+66896499289', chiama: 'Chiama Nok', wa: '66896499289',
    righe: [['Ritrovo', 'Mercoledì 6, entro le 12'], ['Partenza', 'Giovedì 7, alle 9'], ['Da pagare', '7.335 baht di saldo, l’altra metà. Più 900 di ingresso al parco, 300 a testa: il voucher lo esclude'], ['Camera', 'Una Superior per tre, sull’acqua'], ['Compreso', 'Barca con altri ospiti, pranzo, cena e colazione, le rocce di Guilin, il tramonto, il giro all’alba, i kayak'], ['Telefono', '+66 89 649 9289, anche WhatsApp: è Nok']],
    sul: [['Al banco', 'Non si va al molo: prima ci si presenta da Keeree, l’hotel a terra. Dite il nome di Stefano e mostrate il voucher.'],
      ['Se l’auto ritarda', 'Scrivete subito a Nok: la barca è con altri ospiti.']] },
  { id: 'nature', g: 7, d: '7 gen', fino: '4 notti', tipo: 'Hotel', da: 'Nature Beach', chi: 'Klong Nin, Koh Lanta', note: 'Tripla vista giardino. 8.432 baht in contanti.', k: 'nature', booking: 1, maps: 'Nature Beach Resort Koh Lanta', tel: '+6675662560',
    righe: [['Arrivo', 'Giovedì 7, dalle 14 alle 22'], ['Partenza', 'Lunedì 11, dalle 7 alle 11:30'], ['Da pagare', '8.432 baht in contanti: non prendono carte'], ['Colazione', 'A parte, 150 baht a testa'], ['Camera', 'Tripla vista giardino'], ['Indirizzo', '54 Moo 6, Koh Lanta Yai, Krabi 81150'], ['Telefono', '+66 75 662 560']],
    sul: [['Dove andare', 'L’hotel sta sui due lati della strada: reception e ristorante sono dalla parte della spiaggia.'],
      ['L’ultimo giorno', 'Camera libera entro le 11:30, auto alle 12. Gli zaini intanto stanno alla reception.']] },
  { id: 'vietjet', avviso: 'Non è la carta d’imbarco: quella arriva col check-in. Il foglio con i prezzi mostra le tre valigie pagate.', g: 11, d: '11 gen', tipo: 'Volo', da: 'Krabi', oda: '16:30', a: 'Bangkok', oa: '17:55', chi: 'Thai VietJet 343', note: 'Check-in online dal 10 gennaio alle 16:30.', k: 'vietjet', maps: 'Krabi International Airport', web: ['Check-in', 'https://www.vietjetair.com/'],
    righe: [['In aeroporto', 'Verso le 14:30'], ['Bagaglio', '15 kg in stiva'], ['Posti', 'Si scelgono al check-in online'], ['Arrivo', 'Suvarnabhumi, lo stesso del volo di domani']],
    sul: [['Il check-in', 'Si apre 24 ore prima. Fatelo in tutti e tre insieme, così state vicini.']] },
  { id: 'ai2333', avviso: 'Non è la carta d’imbarco: quella arriva col check-in.', g: 12, d: '12 gen', tipo: 'Volo', da: 'Bangkok', oda: '07:55', a: 'Delhi', oa: '11:00', chi: 'Air India 2333', note: 'Check-in verso le 5.', k: 'airindia', maps: 'Suvarnabhumi Airport',
    righe: [['In aeroporto', 'Verso le 5'], ['Terminal a Delhi', '3'], ['Posti', 'Da scegliere al check-in'], ['Bagaglio', 'Una valigia a testa, e 7 kg a mano']],
    sul: [['Al check-in', 'Chiedete le valigie dirette a Malpensa e tutte e due le carte d’imbarco.']] },
  { id: 'ai137', avviso: 'Non è la carta d’imbarco: quella arriva col check-in.', g: 12, d: '12 gen', tipo: 'Volo', da: 'Delhi', oda: '13:25', a: 'Malpensa', oa: '19:25', chi: 'Air India 137', note: '2 ore e 25 per cambiare aereo.', k: 'airindia',
    righe: [['Terminal', '3, si arriva al terminal 1'], ['Posti', 'Edoardo 38G, Nico 38H, Stefano 38J']],
    sul: [['A Delhi', 'Seguite “International transfers”, passate il controllo di sicurezza e andate al gate.']] }
];

/* da avere in tasca, perché lì non prendono altro */
const CONTANTI = [
  ['4 e 5 gennaio', 'Motho', '5.880', 'motho', 'Saldo di casa, auto e giro'],
  ['6 gennaio', 'Keereetara', '8.235', 'keereetara', 'Saldo 7.335, parco 900'],
  ['7 gennaio', 'Nature Beach', '8.432', 'nature', 'Le quattro notti']
];

/* quando qualcosa va storto */
const GUAI = [
  ['Perso il volo in coincidenza', 'I due voli Air India sono su un solo biglietto: al suo banco dei voli in coincidenza devono trovarvi posto sul successivo. Non ricomprate niente. Chiedete anche i pasti e, se si dorme lì, l’hotel.'],
  ['La valigia non arriva', 'Non uscite dalla sala dei nastri. Al banco dei bagagli smarriti fatevi dare il foglio con il numero di pratica, e lasciate l’indirizzo del prossimo hotel.'],
  ['Rubati telefono o portafoglio', 'Bloccate le carte dall’app della banca, anche da un altro telefono. Poi la polizia turistica, 1155: fatevi fare la denuncia scritta.'],
  ['In hotel non trovano la prenotazione', 'Mostrate il numero dalla pagina Biglietti. Se non basta, Booking risponde in italiano.', 'tel:+390223331342', 'Chiama Booking']
];

const PERSONE = [
  { nome: 'Stefano', compagnia: 'Frontier Prime', tel: '+390224128524', telv: '+39 02 2412 8524', web: 'https://sbce.imaitalia.it/webcall/m/008D78', mail: 'sinistri@i4t.it', k: 'stefano',
    passi: [
      ['È grave', 'Prima il 1669 o l’ospedale. La centrale la fate chiamare appena si può.'],
      ['Non è grave', 'Chiamate la centrale prima di andare dal medico: senza, non rimborsano. Vi chiedono nome, polizza, dove siete e cosa è successo. Segnate il numero di pratica.'],
      ['Ricovero', 'La centrale si accorda con l’ospedale e paga direttamente.'],
      ['Visita o farmaci', 'Di solito si paga e poi si chiede il rimborso. Tenete diagnosi, ricetta e ricevute originali.'],
      ['Entro 15 giorni', 'La denuncia si manda anche dal viaggio, da sinistri.i4t.it o per mail, con i documenti in PDF.'],
      ['Cosa copre', 'Ospedale fino a un milione, rientro in Italia senza limite, visite e farmaci fino a 1.000 euro, dentista urgente 150, ricerca e soccorso 2.000. Valgono trekking leggero, kayak e snorkeling.'],
      ['Cosa non copre', 'Bagagli, danni ad altri, malattie che c’erano già, alcol e droghe, scooter senza la patente giusta, arrampicata e arti marziali.']
    ] },
  { nome: 'Nico', compagnia: 'Heymondo Viaggio Tranquillità', tel: '+390224128782', telv: '+39 02 2412 8782', mail: 'sinistri.heymondo@imaitalia.it', k: 'nico',
    nota: 'Dal telefono di Nico la strada più comoda è l’app Heymondo: chiamata gratuita alla centrale e chat con un medico, giorno e notte. Da un altro telefono si chiama il numero, che risponde sempre.',
    passi: [
      ['È grave', 'Prima il 1669 o l’ospedale. La centrale la fate chiamare appena si può.'],
      ['Non è grave', 'Chiamate la centrale prima di andare dal medico e segnate il numero di pratica: per ospedale e pronto soccorso, senza, non rimborsano.'],
      ['Ricovero', 'La centrale apre la pratica e paga direttamente l’ospedale.'],
      ['Visita o farmaci', 'Di solito si paga e poi si chiede il rimborso. Tenete diagnosi, ricetta e ricevute originali. Le condizioni prevedono 75 euro a carico suo.'],
      ['Entro 15 giorni', 'La denuncia si manda anche dal viaggio, dall’app o per mail, con i documenti in PDF.'],
      ['Cosa copre', 'Ospedale fino a 3 milioni, rientro in Italia senza limite, visite e farmaci fino a 1.000 euro, dentista urgente 250. Valgono trekking, kayak e snorkeling.'],
      ['Cosa non copre', 'Bagagli, ricerca e soccorso, malattie che c’erano già, alcol e droghe, moto e scooter senza la patente giusta, rafting, quad e arti marziali.']
    ] },
  { nome: 'Edoardo', k: 'edoardo' }
];

const FRASI = [
  ['Mi sento male, serve un medico', 'ไม่สบาย ต้องการหมอ', 'mai sabai, tongkan mo'],
  ['Portatemi all’ospedale più vicino', 'ช่วยพาไปโรงพยาบาลที่ใกล้ที่สุด', 'chuai pha pai rong phayaban thi klai thi sut'],
  ['Quanto costa?', 'เท่าไหร่ครับ', 'thao rai khrap'],
  ['Senza piccante', 'ไม่เผ็ดครับ', 'mai phet khrap'],
  ['Sono allergico a…', 'ผมแพ้…', 'phom phae…'],
  ['Il conto, per favore', 'เช็คบิลครับ', 'chek bin khrap'],
  ['Dov’è il bagno?', 'ห้องน้ำอยู่ที่ไหนครับ', 'hong nam yu thi nai khrap']
];
