/* Diószeghy Péter Órás — interface, bilingual copy, opening status, quote slip.
   No framework, no trackers. Everything factual comes from the shop's Google listing. */
(function () {
  'use strict';

  var I18N = {
    hu: {
      _title: 'Diószeghy Péter Órás · Órásműhely és ékszerüzlet, Óbuda',
      _desc: 'Órajavítás, teljes szerviz, elem és szíjcsere, antik órák felújítása és ékszerüzlet Óbudán. 1036 Budapest, Lajos u. 43. 4,6 csillag 145 Google-értékelés alapján.',
      skipLink: 'Ugrás a tartalomhoz',
      wmSub: 'Órásműhely és ékszerüzlet · Óbuda',
      navAria: 'Fő navigáció',
      navServices: 'Szolgáltatások', navAnatomy: 'Az óra', navReviews: 'Vélemények',
      navWorkshop: 'Műhely', navHours: 'Nyitvatartás', navAntique: 'Antik órák', navQuote: 'Árajánlat',
      langLabel: 'Nyelv', menuWord: 'Menü', menuOpen: 'Menü megnyitása', menuClose: 'Menü bezárása',

      coverMeta: 'Órásműhely és ékszerüzlet · Óbuda',
      coverRating: '4,6 / 5 · 145 Google-értékelés',
      h1a: 'A pontosság', h1b: 'mestersége.',
      heroLead: 'Órajavítás, teljes szerviz, elem és szíjcsere, antik órák felújítása és ékszerjavítás egy helyen. Minden órát maga a mester vesz kézbe, a Lajos utca 43. kék ajtaja mögött.',
      ctaCall: 'Hívjon', ctaCall2: 'Hívás', ctaQuote: 'Árajánlatkérés', ctaMap: 'Útvonal',
      statusLabel: 'Ma',
      stOpenAM: 'Nyitva · ebédszünet 12:30-tól',
      stOpenPM: 'Nyitva · zárás 17:00-kor',
      stLunch: 'Ebédszünet · nyitás 13:30-kor',
      stClosedDay: 'Zárva · nyitás ma 10:00-kor',
      stClosedFri: 'Zárva · nyitás hétfőn 10:00-kor',
      stClosedWeekend: 'Zárva · nyitás hétfőn 10:00-kor',

      plate1: 'I. tábla', plate1Text: 'Arany kronográf, fekete számlap',
      dragHint: 'Húzza elforgatáshoz',
      dragHint2: 'Húzza elforgatáshoz, nyílbillentyűkkel is forgatható',
      variantLabel: 'Színváltozat', vSteel: 'Acélfehér', vGold: 'Arany', vGreen: 'Zöld', vRed: 'Piros',
      viewLabel: 'Nézet', viewWhole: 'Egész', viewDial: 'Számlap', viewStrap: 'Szíj',
      loading: 'Betöltés', heroFallback: 'A 3D nézet nem érhető el, a kép helyettesíti.',

      fact1: '145 Google-értékelés', fact1Aria: '4,6 csillag az ötből', fiveStars: '5 csillag',
      fact2: 'ötcsillagos értékelés', fact3: '10:00–12:30 · 13:30–17:00',
      fact4: 'Egy ajtó', fact4b: 'óraműhely és ékszerüzlet',

      svcAside: 'Négy szolgáltatás',
      svcH2: 'Minden, ami az <span class="em">órájához</span> kell.',
      svcP: 'A hétköznapi elemcserétől a családi örökség felújításáig. Átvételkor elmondjuk, mi a teendő az órával és mennyibe kerül, mielőtt hozzákezdenénk.',
      s1T: 'Órajavítás és szerviz',
      s1P: 'Mechanikus és kvarcórák teljes felülvizsgálata, tisztítása, olajozása és pontos beállítása, hogy órája újra megbízhatóan járjon.',
      s1Tag: 'Mechanika · kvarc',
      s2T: 'Elem és szíjcsere',
      s2P: 'Elemcsere a legtöbb típushoz, valamint bőr, fém és szilikon szíjak cseréje és méretre állítása. A lemerült óra nem a vég, csak egy új elem kérdése.',
      s2Tag: 'Bőr · fém · szilikon',
      s3T: 'Antik órák javítása',
      s3P: 'Faliórák, asztali órák, ingaórák és zsebórák gondos felújítása, eredeti jellegük és értékük megőrzésével. A családi örökség jó kezekben van.',
      s3Tag: 'Asztali · fali · inga',
      s4T: 'Ékszerüzlet: eladás és javítás',
      s4P: 'Ékszerek értékesítése és javítása az üzletben: gyűrűméret állítás, láncforrasztás, kőpótlás, tisztítás és felújítás.',
      s4Tag: 'Gyűrű · lánc · kő',
      svcQuote: 'Árajánlat',
      processLabel: 'A munka menete',
      step1T: 'Átvétel', step1P: 'Megnézzük az órát, és meghallgatjuk, mi a gond.',
      step2T: 'Árajánlat', step2P: 'Elmondjuk, mire van szükség, és mennyibe kerül.',
      step3T: 'Javítás', step3P: 'A munkát a mester végzi, a saját műhelyében.',
      step4T: 'Átadás', step4P: 'Személyesen adjuk át, működés közben.',

      anaAside: 'Interaktív 3D',
      anaH2: 'Egy karóra, <span class="em">rétegenként</span>.',
      anaP: 'Minden javítás szétszereléssel kezdődik a mester munkaasztalán. Húzza a csúszkát, és nézze meg, milyen rétegekből áll össze egy karóra: üveg, tokkeret, mutatók, számlap, hátlap és szíj.',
      plate2: 'II. tábla', plate2Text: 'Robbanott nézet, hét réteg',
      plate2Hint: 'Khronos kronográf modell · CC BY 4.0',
      expAssembled: 'Összeszerelve', expExploded: 'Szétszedve', expPlay: 'Lejátszás',
      expSlider: 'Robbantott nézet csúszka',
      expError: 'A 3D nézet nem tölthető be, az alkatrészek listája alatta olvasható.',
      partGlass: 'Óraüveg', partBezel: 'Tokkeret', partButtons: 'Korona és nyomógombok',
      partHands: 'Mutatók', partDial: 'Számlap', partBack: 'Hátlap', partBand: 'Szíj és csat',

      revMeta: '145 Google-értékelés · 127 ötcsillagos',
      revP: 'Valódi értékelések a Google felületéről, változtatás nélkül. 145 értékelésből 127 ötcsillagos.',
      revAll: 'Összes értékelés a Google-on',
      revVerified: 'Google-on ellenőrzött értékelések',
      revSource: 'A szövegek szó szerinti idézetek.',
      r1: 'Az órámban elemet cseréltetni voltam itt. Nagyon gyorsan és viszonylag olcsón végezte el az úr a munkát.', r1d: 'egy hónapja',
      r2: 'Nemrég szíjat voltam cseréltetni az úrnál, és ugyan rendkívül nehéz volt a feladat egy speciális eset miatt, nem adta fel, és végül megcsinálta! Nagyon hálás vagyok neki, több szakember nem vállalta, de Ő igen, és kb 30 perc alatt végzett! Csak ajánlani tudom!', r2d: '7 hónapja',
      r3: 'Nagyon gyorsan és tökéletes minőségben dolgozik. Az órámról apró alkatrészek estek le, Péter úgy megcsinálta, hogy nem is látom a ragasztást. Mindenkinek ajánlom.', r3d: '10 hónapja',
      r4: 'Dioszeghy Péter órás mester munkája kiváló, gyors és precíz. Az ára érték arány kimagaslóan jó. Ajánlani tudom mindenkinek.', r4d: '6 éve',
      r5: 'Egy nagy tapasztalattal, gyakorlattal rendelkező órás, aki jártas a mechanikus szerkezetek javításában is, ideértve a régi asztali, fali órák javításában felújításában is.', r5d: '3 éve',
      r6: 'Olcsón gyorsan megcsinálta. Kedves volt és segitőkész az eladó. 100%-ban ajánlani tudom!', r6d: '3 éve',

      antAside: 'A műhely különlegessége',
      antH2: 'Régi órák, <span class="em">új évtizedek</span>.',
      antP1: 'Van, akinek csak egy megállt falióra. A családjának viszont az az óra, amelyik mellett felnőttek. Az ilyen darabokat nem lecserélni kell, hanem tisztességgel felújítani.',
      antP2: 'Asztali, fali és ingaórák szerkezetének javítása és felújítása a műhely különlegessége: az eredeti jelleg megőrzése, hiányzó alkatrészek pótlása, és egy szerkezet, amelyik újra évtizedekre tervez.',
      antQuoteSrc: 'Gábor Fancsikai · Google-értékelés',
      antCta: 'Kérdezzen rá telefonon',
      plate3: 'Műhely', plate3Text: 'Asztali óra szerkezete', plate3Note: 'Illusztráció',

      shopH2: 'Egy mester, egy műhely, <span class="em">egy kék ajtó</span>.',
      abP1: 'A Lajos utca 43. kék ajtaja mögött Diószeghy Péter órásmester dolgozik. Itt nincs futószalag és nincs sorban állás egy pultnál: minden órát maga a mester vizsgál át, javít meg és ad át személyesen.',
      abP2: 'Legyen szó egy lemerült elemről, egy pontatlanul járó szerkezetről vagy egy nagyapa faliórájáról, a munka ugyanazzal a türelemmel készül. Átvételkor elmondjuk, <b>mi történik az órájával</b>, és a javítás áráról is előre tájékoztatjuk.',
      contactAria: 'Kapcsolat',
      kAddr: 'Cím', kPhone: 'Telefon', kHours: 'Nyitvatartás',
      kHoursVal: 'H–P 10:00–12:30, 13:30–17:00',
      doorLine: 'Keresse a kék ajtót',
      plate4: 'Homlokzat', plate4Text: 'A kék ajtó', plate4Note: 'Fotó: Google Maps',

      hoursCap: 'Nyitvatartás · Budapest idő szerint',
      dMon: 'Hétfő', dTue: 'Kedd', dWed: 'Szerda', dThu: 'Csütörtök', dFri: 'Péntek',
      dLunch: 'Ebédszünet', dSat: 'Szombat', dSun: 'Vasárnap', dClosed: 'zárva',
      hnT: 'Az „Ebédelni mentem” tábla',
      hnP: 'Ha dél körül az ajtón az „Ebédelni mentem” feliratot látja, ne forduljon vissza: 13:30-kor nyitunk újra. Telefonon ebédidőben is elérhető.',
      mapLoad: 'Térkép betöltése',
      mapNote: 'A térkép csak kattintásra töltődik be, így az oldal gyors marad.',
      mapTitle: 'Térkép: Diószeghy Péter Órás, 1036 Budapest, Lajos u. 43.',
      mapCapR: '47.5283, 19.0390',

      faqLabel: 'Gyakori kérdések',
      faq1Q: 'Mennyibe kerül egy elemcsere?',
      faq1A: 'Az ár az óra típusától és a szükséges alkatrésztől függ. Átvételkor, még a munka előtt elmondjuk, mire van szükség és mennyibe kerül.',
      faq2Q: 'Megvárhatom az elem- vagy szíjcserét?',
      faq2A: 'Sok egyszerű munka megvárható, az ügyfelek több ilyen esetet is említettek. A pontos idő a típustól és a rögzítéstől függ, ezért érdemes előre telefonálni.',
      faq3Q: 'Mechanikus órákat is javítanak?',
      faq3A: 'Igen. A mechanikus szerkezetek teljes szétszerelése, tisztítása, olajozása és beállítása is a műhely munkái közé tartozik.',
      faq4Q: 'Régi fali- és ingaórákat is vállalnak?',
      faq4A: 'Igen, asztali, fali, inga- és zsebórák javítását és felújítását is végzi a műhely, az eredeti jelleg megőrzésével.',
      faq5Q: 'Előre tudom a javítás árát?',
      faq5A: 'Igen. A vizsgálat után, a javítás megkezdése előtt egyeztetjük a teendőket és a várható költséget.',

      quoteAside: 'Nem tárol adatot',
      quoteH2: 'Írja meg, <span class="em">miben segíthetünk</span>.',
      quoteP: 'Válassza ki a szolgáltatást, és készítse el az üzenetet. Nem kell regisztrálnia, és az űrlap nem tárol adatot.',
      quoteP2: 'Ha inkább telefonon beszélne, hívja a műhelyt nyitvatartási időben.',
      slipTitle: 'Árajánlatkérő', slipNo: 'Munkalap · 01',
      quoteService: 'Mire van szüksége?',
      qOra: 'Órajavítás, szerviz', qElem: 'Elem vagy szíjcsere',
      qAntik: 'Antik óra felújítása', qEkszer: 'Ékszer eladás vagy javítás',
      quoteName: 'Az Ön neve', quoteNamePh: 'Például: Kovács Anna',
      quoteContact: 'Telefonszám vagy e-mail', quoteContactPh: 'Hogyan érhetjük el?',
      quoteMsg: 'Az óra vagy ékszer rövid leírása',
      quoteMsgPh: 'Márka, típus, mi a hiba, mióta áll...',
      quoteSend: 'E-mail megírása', quoteCopy: 'Szöveg másolása', quoteCall: 'Inkább felhívom',
      quoteNote: 'A gomb az Ön levelezőprogramját nyitja meg az elkészített üzenettel. Ha az nem működik, másolja ki a szöveget, vagy hívjon minket.',
      quoteSubject: 'Árajánlatkérés a weboldalról',
      quoteIntro: 'Tisztelt Diószeghy Úr! Árajánlatot kérnék az alábbi munkára.',
      quoteServiceLabel: 'Szolgáltatás', quoteNameLabel: 'Név',
      quoteContactLabel: 'Elérhetőség', quoteMsgLabel: 'Leírás',
      quoteCopied: 'Az üzenet a vágólapra került. Illessze be egy e-mailbe, vagy küldje el a megadott elérhetőségen.',
      quoteOpened: 'A levelezőprogramnak meg kell nyílnia. Ha mégsem, használja a másolás gombot, vagy hívjon minket.',
      quoteCopyFail: 'A másolás nem sikerült. Jelölje ki és másolja kézzel a szöveget.',

      footContactH: 'Kapcsolat', footNavH: 'Oldaltérkép', footHoursH: 'Nyitvatartás',
      footSample: 'Bemutató változat', footTop: 'Vissza a tetejére ↑',
      fine: 'A 3D modell a Khronos <em>Chronograph Watch</em> mintája (© Darmstadt Graphics Group GmbH, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). A makró- és műhelyfotók, valamint a nyitó kép illusztrációk. A vélemények a Google nyilvános felületéről származnak, szó szerinti idézetben. Betűtípus: Fraunces, Schibsted Grotesk és DM Mono (OFL).'
    },

    en: {
      _title: 'Péter Diószeghy, watchmaker · Watch workshop and jeweller, Óbuda',
      _desc: 'Watch repair, full servicing, battery and strap changes, antique clock restoration and a jewellery shop in Óbuda, Budapest. 4.6 stars from 145 Google reviews. 43 Lajos Street, 1036 Budapest.',
      skipLink: 'Skip to content',
      wmSub: 'Watch workshop and jeweller · Óbuda',
      navAria: 'Main navigation',
      navServices: 'Services', navAnatomy: 'The watch', navReviews: 'Reviews',
      navWorkshop: 'Workshop', navHours: 'Opening hours', navAntique: 'Antique clocks', navQuote: 'Quote',
      langLabel: 'Language', menuWord: 'Menu', menuOpen: 'Open menu', menuClose: 'Close menu',

      coverMeta: 'Watch workshop and jeweller · Óbuda',
      coverRating: '4.6 / 5 · 145 Google reviews',
      h1a: 'The craft of', h1b: 'precision.',
      heroLead: 'Watch repair, full servicing, battery and strap changes, antique clock restoration and jewellery repair in one place. Every watch is handled by the master himself, behind the blue door at 43 Lajos Street.',
      ctaCall: 'Call', ctaCall2: 'Call', ctaQuote: 'Request a quote', ctaMap: 'Directions',
      statusLabel: 'Today',
      stOpenAM: 'Open · lunch break from 12:30',
      stOpenPM: 'Open · closes at 17:00',
      stLunch: 'Lunch break · reopens at 13:30',
      stClosedDay: 'Closed · opens today at 10:00',
      stClosedFri: 'Closed · opens Monday at 10:00',
      stClosedWeekend: 'Closed · opens Monday at 10:00',

      plate1: 'Plate I', plate1Text: 'Gold chronograph, black dial',
      dragHint: 'Drag to rotate',
      dragHint2: 'Drag to rotate, or use the arrow keys',
      variantLabel: 'Finish', vSteel: 'Steel white', vGold: 'Gold', vGreen: 'Green', vRed: 'Red',
      viewLabel: 'View', viewWhole: 'Full', viewDial: 'Dial', viewStrap: 'Strap',
      loading: 'Loading', heroFallback: 'The 3D view is unavailable, the photograph stands in.',

      fact1: '145 Google reviews', fact1Aria: '4.6 out of 5 stars', fiveStars: '5 stars',
      fact2: 'five-star reviews', fact3: '10:00–12:30 · 13:30–17:00',
      fact4: 'One door', fact4b: 'watch workshop and jeweller',

      svcAside: 'Four services',
      svcH2: 'Everything your <span class="em">watch</span> needs.',
      svcP: 'From an everyday battery change to restoring a family heirloom. When you drop a watch off, we tell you what it needs and what it costs before any work begins.',
      s1T: 'Watch repair and servicing',
      s1P: 'Complete overhaul, cleaning, oiling and precise regulation of mechanical and quartz watches, so yours keeps reliable time again.',
      s1Tag: 'Mechanical · quartz',
      s2T: 'Battery and strap changes',
      s2P: 'Battery replacement for most models, plus leather, metal and silicone straps fitted and sized. A flat watch is not the end, it just needs a new battery.',
      s2Tag: 'Leather · metal · silicone',
      s3T: 'Antique clock repair',
      s3P: 'Careful restoration of wall clocks, table clocks, pendulum clocks and pocket watches, preserving their original character and value. Your family heirloom is in good hands.',
      s3Tag: 'Table · wall · pendulum',
      s4T: 'Jewellery shop: sales and repair',
      s4P: 'Jewellery sold and repaired in store: ring resizing, chain soldering, stone replacement, cleaning and refurbishment.',
      s4Tag: 'Ring · chain · stone',
      svcQuote: 'Quote',
      processLabel: 'How the work goes',
      step1T: 'Drop-off', step1P: 'We look at the watch and listen to what is wrong.',
      step2T: 'Quote', step2P: 'We say what is needed and what it will cost.',
      step3T: 'Repair', step3P: 'The master does the work in his own workshop.',
      step4T: 'Collection', step4P: 'Handed back in person, running.',

      anaAside: 'Interactive 3D',
      anaH2: 'A wristwatch, <span class="em">layer by layer</span>.',
      anaP: "Every repair begins with taking the watch apart on the master's bench. Move the slider and see the layers a wristwatch is built from: glass, bezel, hands, dial, case back and strap.",
      plate2: 'Plate II', plate2Text: 'Exploded view, seven layers',
      plate2Hint: 'Khronos chronograph model · CC BY 4.0',
      expAssembled: 'Assembled', expExploded: 'Taken apart', expPlay: 'Play',
      expSlider: 'Exploded view slider',
      expError: 'The 3D view could not be loaded; the parts are listed below.',
      partGlass: 'Watch glass', partBezel: 'Bezel', partButtons: 'Crown and pushers',
      partHands: 'Hands', partDial: 'Dial', partBack: 'Case back', partBand: 'Strap and clasp',

      revMeta: '145 Google reviews · 127 five-star',
      revP: 'Real reviews from the public Google listing, unchanged. 127 of the 145 reviews are five stars.',
      revAll: 'All reviews on Google',
      revVerified: 'Reviews verified on Google',
      revSource: 'Quoted word for word.',
      r1: 'I came here to have the battery in my watch replaced. The gentleman did the job very quickly and relatively cheaply.', r1d: 'a month ago',
      r2: 'I recently had a strap changed by the gentleman here, and although the task was extremely difficult because of a special case, he did not give up and did it in the end! I am very grateful to him, several specialists would not take it on, but he did, and he finished in about 30 minutes! I can only recommend him!', r2d: '7 months ago',
      r3: 'He works very quickly and to a perfect standard. Small parts had fallen off my watch, and Péter fixed it so well that I cannot even see the glueing. I recommend him to everyone.', r3d: '10 months ago',
      r4: 'The work of master watchmaker Péter Dioszeghy is excellent, quick and precise. The price to quality ratio is outstandingly good. I can recommend him to everyone.', r4d: '6 years ago',
      r5: 'A watchmaker of great experience and practice, who is also skilled in repairing mechanical movements, including the repair and restoration of old table and wall clocks.', r5d: '3 years ago',
      r6: 'He fixed it cheaply and quickly. The assistant was kind and helpful. I can recommend it 100%!', r6d: '3 years ago',

      antAside: 'A workshop speciality',
      antH2: 'Old clocks, <span class="em">new decades</span>.',
      antP1: 'To some it is only a wall clock that stopped. To their family it is the clock they grew up beside. Pieces like this should not be replaced, they should be restored with care.',
      antP2: 'Repair and restoration of table, wall and pendulum clock movements is a speciality of the workshop: keeping the original character, replacing missing parts, and building a movement ready for decades more.',
      antQuoteSrc: 'Gábor Fancsikai · Google review',
      antCta: 'Ask about it by phone',
      plate3: 'Bench', plate3Text: 'Table clock movement', plate3Note: 'Illustration',

      shopH2: 'One master, one workshop, <span class="em">one blue door</span>.',
      abP1: 'Behind the blue door at 43 Lajos Street, master watchmaker Péter Diószeghy works at his bench. No assembly line and no queue at a counter: the master inspects, repairs and hands back every watch himself.',
      abP2: 'Whether it is a flat battery, a movement that no longer keeps time, or a grandfather wall clock, every job gets the same patience. When you drop it off, we explain <b>what will happen to your watch</b> and tell you the price before work begins.',
      contactAria: 'Contact',
      kAddr: 'Address', kPhone: 'Phone', kHours: 'Opening hours',
      kHoursVal: 'Mon–Fri 10:00–12:30, 13:30–17:00',
      doorLine: 'Look for the blue door',
      plate4: 'Facade', plate4Text: 'The blue door', plate4Note: 'Photo: Google Maps',

      hoursCap: 'Opening hours · Budapest time',
      dMon: 'Monday', dTue: 'Tuesday', dWed: 'Wednesday', dThu: 'Thursday', dFri: 'Friday',
      dLunch: 'Lunch break', dSat: 'Saturday', dSun: 'Sunday', dClosed: 'closed',
      hnT: 'The “Out for lunch” sign',
      hnP: 'If you find the “Ebédelni mentem” (out for lunch) sign on the door around midday, do not turn away: we reopen at 13:30. The phone is answered during lunch as well.',
      mapLoad: 'Load the map',
      mapNote: 'The map loads only on click, which keeps the page fast.',
      mapTitle: 'Map: Péter Diószeghy watchmaker, 43 Lajos St, Budapest',
      mapCapR: '47.5283, 19.0390',

      faqLabel: 'Frequently asked questions',
      faq1Q: 'How much is a battery change?',
      faq1A: 'The price depends on the watch and the parts needed. We tell you what is required and what it costs when you drop it off, before any work starts.',
      faq2Q: 'Can I wait for a battery or strap change?',
      faq2A: 'Many simple jobs can be waited for, and customers mention several such cases. The exact time depends on the model and the fitting, so it is worth calling ahead.',
      faq3Q: 'Do you repair mechanical watches?',
      faq3A: "Yes. Complete disassembly, cleaning, oiling and regulation of mechanical movements is part of the workshop's work.",
      faq4Q: 'Do you take old wall and pendulum clocks?',
      faq4A: 'Yes, the workshop repairs and restores table, wall, pendulum and pocket clocks, preserving their original character.',
      faq5Q: 'Can I know the price in advance?',
      faq5A: 'Yes. After the examination, and before the repair begins, we agree on the work and the expected cost.',

      quoteAside: 'Nothing is stored',
      quoteH2: 'Tell us <span class="em">what you need</span>.',
      quoteP: 'Choose a service and prepare your message. No registration, and this form does not store your data.',
      quoteP2: 'If you would rather talk on the phone, call the workshop during opening hours.',
      slipTitle: 'Quote request', slipNo: 'Work order · 01',
      quoteService: 'What do you need?',
      qOra: 'Watch repair or servicing', qElem: 'Battery or strap change',
      qAntik: 'Antique clock restoration', qEkszer: 'Jewellery sale or repair',
      quoteName: 'Your name', quoteNamePh: 'For example: Anna Kovács',
      quoteContact: 'Phone number or email', quoteContactPh: 'How can we reach you?',
      quoteMsg: 'Short description of the watch or jewellery',
      quoteMsgPh: 'Brand, model, the fault, how long it has been stopped...',
      quoteSend: 'Write the email', quoteCopy: 'Copy text', quoteCall: 'I would rather call',
      quoteNote: 'The button opens your email app with the prepared message. If that does not work, copy the text or call us.',
      quoteSubject: 'Quote request from the website',
      quoteIntro: 'Dear Mr Diószeghy, I would like a quote for the following work.',
      quoteServiceLabel: 'Service', quoteNameLabel: 'Name',
      quoteContactLabel: 'Contact', quoteMsgLabel: 'Description',
      quoteCopied: 'The message is on your clipboard. Paste it into an email or send it using the contact details provided.',
      quoteOpened: 'Your email app should have opened. If it did not, use the copy button or call us.',
      quoteCopyFail: 'Copying did not work. Select and copy the text manually.',

      footContactH: 'Contact', footNavH: 'Site map', footHoursH: 'Opening hours',
      footSample: 'Preview build', footTop: 'Back to top ↑',
      fine: 'The 3D model is the Khronos <em>Chronograph Watch</em> sample (© Darmstadt Graphics Group GmbH, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). The macro and workshop photographs, and the opening image, are illustrations. Reviews come from the public Google listing, quoted word for word. Type: Fraunces, Schibsted Grotesk and DM Mono (OFL).'
    }
  };

  /* keys whose value contains markup */
  var HTML_KEYS = { svcH2: 1, anaH2: 1, antH2: 1, shopH2: 1, quoteH2: 1, abP2: 1, fine: 1 };
  var MAPS_URL = 'https://maps.app.goo.gl/7Z4ijfZNGDqfypiS8';
  var MAP_EMBED = 'https://www.openstreetmap.org/export/embed.html?bbox=19.0269%2C47.5194%2C19.0509%2C47.5374&layer=mapnik&marker=47.528364%2C19.038912';

  var lang = 'hu';
  try {
    var saved = localStorage.getItem('dio-lang');
    if (saved === 'en' || saved === 'hu') lang = saved;
  } catch (e) { /* private mode */ }

  function dict() { return I18N[lang]; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function fmtNum(v, dec) {
    var loc = lang === 'hu' ? 'hu-HU' : 'en-GB';
    try {
      return Number(v).toLocaleString(loc, { minimumFractionDigits: dec, maximumFractionDigits: dec });
    } catch (e) {
      return (Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec);
    }
  }

  /* ---------------------------------------------------------- opening hours */
  function budapestNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Budapest', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
      return { day: dayMap[o.weekday], m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), m: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function statusNow() {
    var bp = budapestNow(), day = bp.day, m = bp.m;
    var weekday = day >= 1 && day <= 5;
    if (weekday && m >= 600 && m < 750) return { open: true, key: 'stOpenAM' };
    if (weekday && m >= 810 && m < 1020) return { open: true, key: 'stOpenPM' };
    if (weekday && m >= 750 && m < 810) return { open: false, key: 'stLunch' };
    if (weekday && m < 600) return { open: false, key: 'stClosedDay' };
    if (weekday) return { open: false, key: 'stClosedFri' };
    return { open: false, key: 'stClosedWeekend' };
  }

  function renderStatus() {
    var box = document.getElementById('openStatus');
    var text = document.getElementById('statusText');
    if (!box || !text) return;
    var s = statusNow();
    box.classList.toggle('open', s.open);
    text.textContent = dict()[s.key];
    box.setAttribute('aria-label', dict().statusLabel + ': ' + dict()[s.key]);
  }

  function markToday() {
    var day = budapestNow().day;
    $$('#nyitvatartas .hours tr.hrow').forEach(function (row, i) {
      var isToday = day >= 1 && day <= 5 && i === day - 1;
      row.classList.toggle('today', isToday);
      if (isToday) row.setAttribute('aria-current', 'date');
      else row.removeAttribute('aria-current');
    });
  }

  /* ------------------------------------------------------------- language */
  function applyLang() {
    var d = dict();
    document.documentElement.lang = lang;
    document.title = d._title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', d._desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', d._title);

    $$('[data-i18n]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var v = d[el.getAttribute('data-i18n-ph')];
      if (v != null) el.setAttribute('placeholder', v);
    });

    $$('#langSwitch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
      var open = document.body.classList.contains('menu-open');
      menuBtn.setAttribute('aria-label', open ? d.menuClose : d.menuOpen);
    }

    renderStatus();
    markToday();
    renderScore();
    document.dispatchEvent(new CustomEvent('dio-lang', { detail: lang }));
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'hu';
    try { localStorage.setItem('dio-lang', lang); } catch (e) { }
    applyLang();
  }

  $$('#langSwitch button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ------------------------------------------------------------ score count */
  var scoreEl = $('.score [data-count]');
  var scoreTarget = scoreEl ? parseFloat(scoreEl.getAttribute('data-count')) : 0;
  var scoreDec = scoreEl ? parseInt(scoreEl.getAttribute('data-dec') || '0', 10) : 0;
  var scoreDone = false;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderScore(value) {
    if (!scoreEl) return;
    scoreEl.textContent = fmtNum(typeof value === 'number' ? value : scoreTarget, scoreDec);
  }

  function animateScore() {
    if (!scoreEl || scoreDone) return;
    scoreDone = true;
    if (reduce) { renderScore(scoreTarget); return; }
    var t0 = performance.now(), dur = 1100;
    (function step(now) {
      var p = Math.min((now - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      scoreEl.textContent = fmtNum(scoreTarget * eased, scoreDec);
      if (p < 1) requestAnimationFrame(step);
      else renderScore(scoreTarget);
    })(t0);
  }

  /* ----------------------------------------------------------- masthead nav */
  var progress = document.getElementById('scrollProgress');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      if (progress) {
        var max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
      }
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? dict().menuClose : dict().menuOpen);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!mobileMenu.classList.contains('open')); });
  if (mobileMenu) $$('a', mobileMenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', function () { if (innerWidth > 1020) setMenu(false); }, { passive: true });

  /* active section */
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px' });
    navLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) navObserver.observe(sec);
    });
  }

  if (scoreEl && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { animateScore(); so.disconnect(); }
    }, { threshold: .6 });
    so.observe(scoreEl);
  } else {
    animateScore();
  }

  /* --------------------------------------------------------- 3D controls */
  window.__dioVariant = 1;
  var variantButtons = $$('[data-variant]');
  variantButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-variant'), 10);
      window.__dioVariant = idx;
      variantButtons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      document.dispatchEvent(new CustomEvent('dio-variant', { detail: idx }));
    });
  });
  document.addEventListener('dio-variant-auto', function (e) {
    var idx = e.detail;
    window.__dioVariant = idx;
    variantButtons.forEach(function (b) {
      var on = parseInt(b.getAttribute('data-variant'), 10) === idx;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
  var viewButtons = $$('[data-view]');
  viewButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      viewButtons.forEach(function (b) { b.classList.toggle('on', b === btn); });
      document.dispatchEvent(new CustomEvent('dio-view', { detail: btn.getAttribute('data-view') }));
    });
  });

  /* service rows preselect the quote slip */
  $$('[data-quote-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var value = a.getAttribute('data-quote-service');
      var radio = document.querySelector('input[name="service"][value="' + value + '"]');
      if (radio) radio.checked = true;
    });
  });

  /* ------------------------------------------------------------ quote slip */
  var form = document.getElementById('quoteForm');
  var quoteStatus = document.getElementById('quoteStatus');

  function selectedService() {
    var el = form ? form.querySelector('input[name="service"]:checked') : null;
    return el ? el.value : 'ora';
  }
  function serviceLabel(value) {
    var d = dict();
    return { ora: d.qOra, elem: d.qElem, antik: d.qAntik, ekszer: d.qEkszer }[value] || d.qOra;
  }
  function quoteText() {
    var d = dict();
    var name = (document.getElementById('quoteName') || {}).value || '';
    var contact = (document.getElementById('quoteContact') || {}).value || '';
    var msg = (document.getElementById('quoteMsg') || {}).value || '';
    return [
      d.quoteIntro, '',
      d.quoteServiceLabel + ': ' + serviceLabel(selectedService()),
      d.quoteNameLabel + ': ' + name.trim(),
      d.quoteContactLabel + ': ' + contact.trim(),
      d.quoteMsgLabel + ': ' + (msg.trim() || '-'), '',
      'Diószeghy Péter Órás · 1036 Budapest, Lajos u. 43 · +36 20 365 9433'
    ].join('\n');
  }
  function showQuoteStatus(key) {
    if (!quoteStatus) return;
    quoteStatus.textContent = dict()[key];
    quoteStatus.classList.add('show');
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      showQuoteStatus('quoteOpened');
      window.location.href = 'mailto:dioszeghypeter@freemail.hu?subject=' +
        encodeURIComponent(dict().quoteSubject) + '&body=' + encodeURIComponent(quoteText());
    });
    var copyBtn = document.getElementById('quoteCopy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      if (!form.reportValidity()) return;
      var text = quoteText();
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showQuoteStatus(ok ? 'quoteCopied' : 'quoteCopyFail');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showQuoteStatus('quoteCopied'); }, fallback);
      } else fallback();
    });
  }

  /* -------------------------------------------------------------- map */
  var mapBtn = document.getElementById('mapLoad');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      var frame = document.getElementById('mapFrame');
      if (!frame || frame.querySelector('iframe')) return;
      var iframe = document.createElement('iframe');
      iframe.title = dict().mapTitle;
      iframe.loading = 'lazy';
      iframe.src = MAP_EMBED;
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      frame.appendChild(iframe);
      frame.classList.add('loaded');
      var load = frame.querySelector('.map-load');
      if (load) load.remove();
    });
  }

  /* footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* external map link: keep the short link honest in both languages */
  $$('a[href="' + MAPS_URL + '"]').forEach(function (a) {
    a.setAttribute('rel', 'noopener');
    if (!a.getAttribute('target')) a.setAttribute('target', '_blank');
  });

  applyLang();
  setInterval(renderStatus, 60000);
})();
