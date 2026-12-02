/* Diószeghy Órásműhely — UI, i18n, lead capture, status. No framework. */
(function () {
  'use strict';

  var I18N = {
    hu: {
      _title: 'Diószeghy Péter Órás · Órásműhely és Ékszerüzlet, Óbuda',
      _desc: 'Órajavítás, szerviz, elem és szíjcsere, antik órák javítása és ékszerüzlet Óbudán. 4,6 csillag 145 Google értékelés alapján. 1036 Budapest, Lajos u. 43.',
      skipLink: 'Ugrás a tartalomhoz',
      logoSub: 'Órásmester · Óbuda', logoSub2: 'Órásmester · Óbuda',
      navServices: 'Szolgáltatások', navMovement: 'Felépítés', navWork: 'Munkáink', navAbout: 'Rólunk',
      navReviews: 'Vélemények', navHours: 'Nyitvatartás', navContact: 'Kapcsolat', navQuote: 'Árajánlat',
      menuOpen: 'Menü megnyitása', menuClose: 'Menü bezárása',
      callBtn: 'Hívás', callNow: 'Hívjon most', callNow2: 'Hívjon most', callNow3: 'Hívjon most',
      directions: 'Útvonal', directions2: 'Útvonal', openMaps: 'Megnyitás Google Mapsben',
      heroEyebrow: 'Órásműhely és ékszerüzlet · Óbuda',
      heroH1a: 'A pontosság', heroH1b: 'mestersége.',
      heroSub: 'Órajavítás, teljes szerviz, elem és szíjcsere, antik órák felújítása és ékszerjavítás egy helyen, a Lajos utca 43-ban. Minden órát maga a mester vesz kézbe.',
      heroToday: 'Ma', heroAnd: 'és', heroClosedToday: 'Ma zárva · Nyitás hétköznap 10:00-kor',
      ratingTxt: '145 Google értékelés alapján', heroTrust: '127 ötcsillagos értékelés',
      chipGoogle: 'Google értékelés', chipDoor: 'Keresse a kék ajtót',
      loading: 'Betöltés', loading2: 'Betöltés', dragHint: 'Húzza elforgatáshoz',
      viewWhole: 'Egész', viewDial: 'Számlap', viewStrap: 'Szíj', viewLabel: '3D nézet',
      variantLabel: 'Színváltozat', vWhite: 'Acélfehér', vGold: 'Éjféli arany', vGreen: 'Zöld', vRed: 'Piros',
      scrollDown: 'Görgessen a felfedezéshez', heroQuote: 'Árajánlat',
      mq1: 'Órajavítás', mq2: 'Teljes szerviz', mq3: 'Elemcsere', mq4: 'Szíjcsere', mq5: 'Antik órák javítása', mq6: 'Ékszerüzlet', mq7: 'Ékszerjavítás',
      svcEyebrow: 'Szolgáltatások', svcH2: 'Minden, ami az órájához kell',
      svcP: 'A hétköznapi elemcserétől a családi örökség felújításáig. Átvételkor elmondjuk, mi a teendő az órával, és mennyibe kerül, mielőtt hozzákezdenénk.',
      s1T: 'Órajavítás és szerviz', s1P: 'Mechanikus és kvarcórák teljes felülvizsgálata, tisztítása, olajozása és pontos beállítása, hogy órája újra megbízhatóan járjon.',
      s2T: 'Elem és szíjcsere', s2P: 'Elemcsere a legtöbb típushoz, valamint bőr, fém és szilikon szíjak cseréje és méretre állítása. A lemerült óra nem a vég, csak egy új elem kérdése.',
      s3T: 'Antik órák javítása', s3P: 'Faliórák, asztali órák, ingaórák és zsebórák gondos felújítása, eredeti jellegük és értékük megőrzésével. A családi örökség jó kezekben van.',
      s4T: 'Ékszerüzlet: eladás és javítás', s4P: 'Ékszerek értékesítése és javítása az üzletben: gyűrűméret állítás, láncforrasztás, kőpótlás, tisztítás és felújítás.',
      svcCta: 'Kérjen árajánlatot',
      expEyebrow: 'Az óra felépítése', expH2: 'Egy karóra, rétegenként',
      expP: 'Minden javítás szétszereléssel kezdődik a mester munkaasztalán. Húzza a csúszkát, és nézze meg, milyen rétegekből áll össze egy karóra: üveg, tokkeret, mutatók, számlap, hátlap és szíj.',
      expAssembled: 'Összeszerelve', expExploded: 'Szétszedve', expSlider: 'Robbantott nézet csúszka',
      expError: 'A 3D nézet nem tölthető be.', expPlay: 'Lejátszás', expPlayAria: 'A rétegek animált bemutatása',
      partGlass: 'Óraüveg', partBezel: 'Tokkeret', partHands: 'Mutatók', partDial: 'Számlap',
      partButtons: 'Korona és nyomógombok', partBack: 'Hátlap', partBand: 'Szíj és csat',
      macroEyebrow: 'A részletek', macroH2: 'A pontosság közelről',
      macroP: 'Egy jó óra minden részlete a megbízható járást szolgálja. A szerviz során a láthatatlan alkatrészek is ugyanakkora figyelmet kapnak, mint a számlap és a tok.',
      macro1T: 'Mechanika, nagyító alatt', macro1P: 'Tisztítás, olajozás és beállítás: a mechanikus szerkezet minden alkatrésze a helyére kerül, hogy újra pontosan járjon.',
      macro2T: 'A számlap és a tok', macro2P: 'Legyen szó kvarcóráról vagy mechanikus darabról, a cél ugyanaz: megbízható működés és megőrzött megjelenés.',
      macroNote: 'A makró felvételek hangulati illusztrációk.',
      workEyebrow: 'Munkáink', workH2: 'A mester munkái, ügyfelek szavaival',
      workP: 'Négyféle munka, ami nap mint nap az asztalra kerül. Mindegyikhez egy valódi Google értékelés tartozik.',
      w1T: 'Elem és szíj, akár meg is várható', w1P: 'A legtöbb elemcsere és szíjcsere még aznap, sokszor megvárhatóan elkészül, akkor is, ha a tok vagy a szíj rögzítése speciális megoldást kíván.',
      w1Q: 'Több szakember nem vállalta, de Ő igen, és kb 30 perc alatt végzett.',
      w2T: 'Mechanikus szerkezetek szervize', w2P: 'Teljes szétszerelés, tisztítás, olajozás és finomhangolás. A mechanikus szerkezet akkor jó, ha hónapok múlva is pontosan jár.',
      w2Q: 'Dioszeghy Péter órás mester munkája kiváló, gyors és precíz.',
      w3T: 'Antik órák felújítása', w3P: 'Fali, asztali és ingaórák javítása és felújítása, eredeti alkatrészekkel és türelemmel, hogy az örökség a következő generációnak is járjon.',
      w3Q: 'Jártas a régi asztali, fali órák javításában, felújításában is.',
      w4T: 'Apró javítások, láthatatlanul', w4P: 'Leesett alkatrészek, törött rögzítések, ékszerjavítás. A jó javítás az, amelyik után nem látszik, hogy valaha baj volt.',
      w4Q: 'Úgy megcsinálta, hogy nem is látom a ragasztást.',
      abEyebrow: 'Rólunk', abH2: 'Egy mester, egy műhely, egy kék ajtó',
      abP1: 'A Lajos utca 43. kék ajtaja mögött Diószeghy Péter órásmester dolgozik. Itt nincs futószalag és nincs sorban állás egy pultnál: minden órát maga a mester vizsgál át, javít meg és ad át személyesen.',
      abP2: 'Legyen szó egy lemerült elemről, egy pontatlanul járó szerkezetről vagy egy nagyapa faliórájáról, a munka ugyanazzal a türelemmel készül. Átvételkor elmondjuk, <b>mi történik az órájával</b>, és a javítás áráról is előre tájékoztatjuk.',
      doorCapB: 'A kék ajtó', doorCap: 'Lajos u. 43, Óbuda',
      st1: 'Google csillag', st2: 'Értékelés', st3: 'Üzlet egy ajtó mögött: órás és ékszer',
      spotEyebrow: 'A mester szívügye', spotH2: 'Antik órák, új élettel',
      spotP1: 'Van, akinek csak egy megállt falióra. A családjának viszont az az óra, amelyik mellett felnőttek. Az ilyen darabokat nem cserélni kell, hanem <b>tisztességgel felújítani</b>.',
      spotP2: 'Asztali, fali és ingaórák szerkezetének javítása és felújítása a műhely különlegessége: eredeti jelleg megőrzése, hiányzó alkatrészek pótlása, és egy szerkezet, amelyik újra évtizedekre tervez.',
      spotCta: 'Kérdezzen rá telefonon',
      revEyebrow: 'Vélemények', revH2a: '4,6 csillag,', revH2b: '145 értékelésből',
      revP: 'Valódi értékelések a Google felületéről, változtatás nélkül. 145 értékelésből 127 ötcsillagos.',
      revSummary: 'Google-értékelések', revCount: '145 értékelés', revFive: '127 ötcsillagos',
      revAll: 'Összes értékelés a Google-on', revVerified: 'Google-on ellenőrzött',
      r1: 'Az órámban elemet cseréltetni voltam itt. Nagyon gyorsan és viszonylag olcsón végezte el az úr a munkát.', r1d: 'egy hónapja',
      r2: 'Nemrég szíjat voltam cseréltetni az úrnál, és ugyan rendkívül nehéz volt a feladat egy speciális eset miatt, nem adta fel, és végül megcsinálta! Nagyon hálás vagyok neki, több szakember nem vállalta, de Ő igen, és kb 30 perc alatt végzett! Csak ajánlani tudom!', r2d: '7 hónapja',
      r3: 'Nagyon gyorsan és tökéletes minőségben dolgozik. Az órámról apró alkatrészek estek le, Péter úgy megcsinálta, hogy nem is látom a ragasztást. Mindenkinek ajánlom.', r3d: '10 hónapja',
      r4: 'Dioszeghy Péter órás mester munkája kiváló, gyors és precíz. Az ára érték arány kimagaslóan jó. Ajánlani tudom mindenkinek.', r4d: '6 éve',
      r5: 'Egy nagy tapasztalattal, gyakorlattal rendelkező órás, aki jártas a mechanikus szerkezetek javításában is, ideértve a régi asztali, fali órák javításában felújításában is.', r5d: '3 éve',
      r6: 'Olcsón gyorsan megcsinálta. Kedves volt és segitőkész az eladó. 100%-ban ajánlani tudom!', r6d: '3 éve',
      quoteEyebrow: 'Árajánlat', quoteH2: 'Írja meg, miben segíthetünk',
      quoteP: 'Válassza ki a szolgáltatást, és készítse el az üzenetet. Nem kell regisztrálnia, és az űrlap nem tárol adatot.',
      quoteService: 'Mire van szüksége?', quoteName: 'Az Ön neve', quoteNamePh: 'Például: Kovács Anna',
      quoteContact: 'Telefonszám vagy e-mail', quoteContactPh: 'Hogyan érjük el?',
      quoteMsg: 'Az óra vagy ékszer rövid leírása', quoteMsgPh: 'Márka, típus, mi a hiba, mióta áll...',
      qOra: 'Órajavítás, szerviz', qElem: 'Elem vagy szíjcsere', qAntik: 'Antik óra felújítása', qEkszer: 'Ékszer eladás vagy javítás',
      quoteSend: 'E-mail megírása', quoteCopy: 'Szöveg másolása', quoteCall: 'Inkább felhívom',
      quoteNote: 'A gomb az Ön levelezőprogramját nyitja meg az elkészített üzenettel. Ha az nem működik, másolja ki a szöveget, vagy hívjon minket.',
      quoteSubject: 'Árajánlatkérés a weboldalról',
      quoteIntro: 'Tisztelt Diószeghy Úr! Árajánlatot kérnék az alábbi munkára.',
      quoteServiceLabel: 'Szolgáltatás', quoteNameLabel: 'Név', quoteContactLabel: 'Elérhetőség', quoteMsgLabel: 'Leírás',
      quoteCopied: 'Az üzenet a vágólapra került. Illessze be egy e-mailbe, vagy küldje el a megadott elérhetőségen.',
      quoteOpened: 'A levelezőprogramnak meg kellett nyílnia. Ha mégsem, használja a másolás gombot, vagy hívjon minket.',
      quoteCopyFail: 'A másolás nem sikerült. Jelölje ki és másolja kézzel a szöveget.',
      hrEyebrow: 'Nyitvatartás', hrH2: 'Mikor talál meg minket',
      dMon: 'Hétfő', dTue: 'Kedd', dWed: 'Szerda', dThu: 'Csütörtök', dFri: 'Péntek',
      dLunch: 'Ebédidő', dSat: 'Szombat', dSun: 'Vasárnap', closed1: 'zárva', closed2: 'zárva',
      hnT: 'Az „Ebédelni mentem” tábla',
      hnP: 'Ha dél körül az ajtón az „Ebédelni mentem” feliratot látja, ne forduljon vissza: 13:30-kor nyitunk újra, és várjuk vissza. Telefonon ebédidőben is elérhetőek vagyunk.',
      faqEyebrow: 'Gyakori kérdések', faqH2: 'Mielőtt elhozná az óráját',
      faqP: 'A legfontosabb válaszok egy helyen. Ha az Ön kérdése nem szerepel itt, hívjon nyugodtan.',
      faq1Q: 'Mennyibe kerül egy elemcsere?', faq1A: 'Az ár az óra típusától és a szükséges alkatrésztől függ. Átvételkor, még a munka előtt elmondjuk, mire van szükség és mennyibe kerül.',
      stepEyebrow: 'Így dolgozunk', stepH2: 'Négy lépés, amíg az óra újra jár',
      stepP: 'Nincs meglepetés: minden szakaszban tudja, mi történik az órájával, és mennyibe kerül.',
      step1T: 'Behozza az órát', step1D: 'Jöjjön be nyitvatartási időben, a Lajos utca 43. alá. Ha nagyobb munkára készül, érdemes előre telefonálni, hogy legyen idő átnézni.',
      step2T: 'Átnézés és ár', step2D: 'A mester megvizsgálja az órát, és elmondja, mi a hiba, mi a teendő és mennyibe kerül, még a munka megkezdése előtt.',
      step3T: 'A javítás', step3D: 'Tisztítás, olajozás, alkatrészcsere, szíj vagy elem: a munka a műhelyben, kézzel készül, nem futószalagon.',
      step4T: 'Átvétel', step4D: 'Az elkészült órát a mester adja át, beállítva, és elmondja, mire érdemes figyelni a következő években.',
      faq2Q: 'Megvárhatom az elem- vagy szíjcserét?', faq2A: 'Sok egyszerű munka megvárható, az ügyfelek több ilyen esetet is említettek. A pontos idő a típustól és a rögzítéstől függ, ezért érdemes előre telefonálni.',
      faq3Q: 'Mechanikus órákat is javítanak?', faq3A: 'Igen. A mechanikus szerkezetek teljes szétszerelése, tisztítása, olajozása és beállítása is a műhely munkái közé tartozik.',
      faq4Q: 'Régi fali- és ingaórákat is vállalnak?', faq4A: 'Igen, asztali, fali, inga- és zsebórák javítását és felújítását is végzi a műhely, az eredeti jelleg megőrzésével.',
      faq5Q: 'Előre tudom a javítás árát?', faq5A: 'Igen. A vizsgálat után, a javítás megkezdése előtt egyeztetjük a teendőket és a várható költséget.',
      faq6Q: 'Hol találom az üzletet?', faq6A: '1036 Budapest, Lajos utca 43., Óbudán. A bejárat egy jól látható mélykék ajtó. Hétköznap 10:00 és 17:00 között tartunk nyitva, 12:30 és 13:30 között ebédszünettel.',
      ctEyebrow: 'Kapcsolat', ctH2: 'Ugorjon be, vagy hívjon',
      addrL: 'Cím', hrsL: 'Nyitvatartás', hrsV: 'Hétfő – Péntek: 10:00 – 12:30 és 13:30 – 17:00', telL: 'Telefon',
      mapLoad: 'Térkép betöltése', mapLoadNote: 'A térkép csak kattintásra töltődik be, így az oldal gyors marad.',
      mapTitle: 'Térkép: Diószeghy Péter Órás, 1036 Budapest, Lajos u. 43',
      fine: 'Minta weboldal, készült bemutató céllal. A 3D óramodell: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch" target="_blank" rel="noopener">Chronograph Watch</a>, © Darmstadt Graphics Group GmbH, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> licenc alatt, a Khronos Group mintaanyagából. A makró felvételek hangulati illusztrációk.',
      footNav: 'Oldaltérkép', footLegal: 'Az oldalon szereplő értékelések a Google nyilvános felületéről származnak, szó szerinti idézetben.',
      watchAlt: 'Arany kronográf karóra, 3D modell'
    },
    en: {
      _title: 'Diószeghy Péter Órás · Watchmaker and Jeweler, Óbuda Budapest',
      _desc: 'Watch repair, servicing, battery and strap replacement, antique clock restoration and jewelry in Óbuda. Rated 4.6 from 145 Google reviews. 43 Lajos Street, Budapest.',
      skipLink: 'Skip to content',
      logoSub: 'Master watchmaker · Óbuda', logoSub2: 'Master watchmaker · Óbuda',
      navServices: 'Services', navMovement: 'Anatomy', navWork: 'Our work', navAbout: 'About',
      navReviews: 'Reviews', navHours: 'Opening hours', navContact: 'Contact', navQuote: 'Quote',
      menuOpen: 'Open menu', menuClose: 'Close menu',
      callBtn: 'Call', callNow: 'Call now', callNow2: 'Call now', callNow3: 'Call now',
      directions: 'Directions', directions2: 'Directions', openMaps: 'Open in Google Maps',
      heroEyebrow: 'Watch workshop and jewelry store · Óbuda',
      heroH1a: 'The craft of', heroH1b: 'precision.',
      heroSub: "Watch repair, full servicing, battery and strap replacement, antique clock restoration and jewelry repair in one place, at 43 Lajos Street. Every watch passes through the master's own hands.",
      heroToday: 'Today', heroAnd: 'and', heroClosedToday: 'Closed today · Opens weekdays at 10:00',
      ratingTxt: 'based on 145 Google reviews', heroTrust: '127 five-star reviews',
      chipGoogle: 'Google rating', chipDoor: 'Look for the blue door',
      loading: 'Loading', loading2: 'Loading', dragHint: 'Drag to rotate',
      viewWhole: 'Full', viewDial: 'Dial', viewStrap: 'Strap', viewLabel: '3D view',
      variantLabel: 'Finish', vWhite: 'Steel white', vGold: 'Midnight gold', vGreen: 'Commerce green', vRed: 'Khronos red',
      scrollDown: 'Scroll to discover', heroQuote: 'Request a quote',
      mq1: 'Watch repair', mq2: 'Full servicing', mq3: 'Battery change', mq4: 'Strap change', mq5: 'Antique clock repair', mq6: 'Jewelry store', mq7: 'Jewelry repair',
      svcEyebrow: 'Services', svcH2: 'Everything your watch needs',
      svcP: 'From an everyday battery change to restoring a family heirloom. When you drop your watch off, we tell you what it needs and what it costs before any work begins.',
      s1T: 'Watch repair and servicing', s1P: 'Complete overhaul, cleaning, oiling and precise regulation of mechanical and quartz watches, so yours keeps reliable time again.',
      s2T: 'Battery and strap replacement', s2P: 'Battery replacement for most models, plus leather, metal and silicone straps fitted and sized. A flat watch is not the end, it just needs a new battery.',
      s3T: 'Antique clock repair', s3P: 'Careful restoration of wall clocks, table clocks, pendulum clocks and pocket watches, preserving their original character and value. Your family heirloom is in good hands.',
      s4T: 'Jewelry store: sales and repair', s4P: 'Jewelry sold and repaired in store: ring resizing, chain soldering, stone replacement, cleaning and refurbishment.',
      svcCta: 'Request a quote',
      expEyebrow: 'Anatomy of a watch', expH2: 'A wristwatch, layer by layer',
      expP: "Every repair on the master's bench starts with taking the watch apart. Drag the slider and see the layers a wristwatch is built from: glass, bezel, hands, dial, case back and strap.",
      expAssembled: 'Assembled', expExploded: 'Taken apart', expSlider: 'Exploded view slider',
      expError: 'The 3D view could not be loaded.', expPlay: 'Play', expPlayAria: 'Play the animated layer demonstration',
      partGlass: 'Watch glass', partBezel: 'Bezel', partHands: 'Hands', partDial: 'Dial',
      partButtons: 'Crown and pushers', partBack: 'Case back', partBand: 'Strap and clasp',
      macroEyebrow: 'The details', macroH2: 'Precision up close',
      macroP: 'Every detail of a good watch serves reliable timekeeping. During service, the hidden components receive the same attention as the dial and the case.',
      macro1T: 'The movement under magnification', macro1P: 'Cleaning, oiling and regulation: every part of a mechanical movement is put back where it belongs so it keeps time again.',
      macro2T: 'The dial and the case', macro2P: 'Quartz or mechanical, the goal is the same: dependable operation and a look that stays true to the original.',
      macroNote: 'Macro photographs are atmospheric illustrations.',
      workEyebrow: 'Our work', workH2: "The master's work, in his customers' words",
      workP: 'Four kinds of work that land on the bench day after day. Each one comes with a real Google review.',
      w1T: 'Battery and strap, often while you wait', w1P: 'Most battery and strap changes are done the same day, often while you wait, even when the case or the strap fitting needs a special solution.',
      w1Q: 'Several specialists would not take it on, but he did, and finished in about 30 minutes.',
      w2T: 'Servicing mechanical movements', w2P: 'Complete disassembly, cleaning, oiling and fine regulation. A mechanical movement is right when it still keeps perfect time months later.',
      w2Q: 'The work of master watchmaker Péter Dioszeghy is excellent, quick and precise.',
      w3T: 'Restoring antique clocks', w3P: 'Repair and restoration of wall, table and pendulum clocks, with original parts and patience, so the heirloom keeps running for the next generation.',
      w3Q: 'He is also skilled in the repair and restoration of old table and wall clocks.',
      w4T: 'Small repairs, invisibly done', w4P: 'Fallen components, broken fittings, jewelry repair. A good repair is the one you cannot see afterwards.',
      w4Q: 'Péter fixed it so well that I cannot even see the glueing.',
      abEyebrow: 'About', abH2: 'One master, one workshop, one blue door',
      abP1: 'Behind the blue door at 43 Lajos Street, master watchmaker Péter Diószeghy works at his bench. No assembly line and no queue at a counter: the master inspects, repairs and hands back every watch himself.',
      abP2: 'Whether it is a flat battery, a movement that no longer keeps time, or a grandfather wall clock, every job gets the same patience. When you drop it off, we explain <b>what will happen to your watch</b> and tell you the price before the repair begins.',
      doorCapB: 'The blue door', doorCap: '43 Lajos Street, Óbuda',
      st1: 'Google stars', st2: 'Reviews', st3: 'Two trades behind one door: watches and jewelry',
      spotEyebrow: "The master's passion", spotH2: 'Antique clocks, brought back to life',
      spotP1: 'To some it is only a wall clock that stopped. To their family it is the clock they grew up beside. Pieces like this should not be replaced, they should be <b>restored with care</b>.',
      spotP2: 'Repair and restoration of table, wall and pendulum clock movements is a specialty of the workshop: preserving the original character, replacing missing parts, and building a movement ready for decades more.',
      spotCta: 'Ask about it by phone',
      revEyebrow: 'Reviews', revH2a: '4.6 stars,', revH2b: 'from 145 reviews',
      revP: 'Real Google reviews, translated from Hungarian without changing what they say. 127 of the 145 reviews are five stars.',
      revSummary: 'Google reviews', revCount: '145 reviews', revFive: '127 five-star reviews',
      revAll: 'All reviews on Google', revVerified: 'Verified on Google',
      r1: 'I came here to have the battery in my watch replaced. The gentleman did the job very quickly and relatively cheaply.', r1d: 'a month ago',
      r2: 'I recently had a strap changed by the gentleman here, and although the task was extremely difficult because of a special case, he did not give up and did it in the end! I am very grateful to him, several specialists would not take it on, but he did, and he finished in about 30 minutes! I can only recommend him!', r2d: '7 months ago',
      r3: 'He works very quickly and to a perfect standard. Small parts had fallen off my watch, and Péter fixed it so well that I cannot even see the glueing. I recommend him to everyone.', r3d: '10 months ago',
      r4: 'The work of master watchmaker Péter Dioszeghy is excellent, quick and precise. The price to quality ratio is outstandingly good. I can recommend him to everyone.', r4d: '6 years ago',
      r5: 'A watchmaker of great experience and practice, who is also skilled in repairing mechanical movements, including the repair and restoration of old table and wall clocks.', r5d: '3 years ago',
      r6: 'He fixed it cheaply and quickly. The assistant was kind and helpful. I can recommend it 100%!', r6d: '3 years ago',
      quoteEyebrow: 'Request a quote', quoteH2: 'Tell us what you need',
      quoteP: 'Choose a service and prepare your message. No registration, and this form does not store your data.',
      quoteService: 'What do you need?', quoteName: 'Your name', quoteNamePh: 'For example: Anna Kovács',
      quoteContact: 'Phone number or email', quoteContactPh: 'How can we reach you?',
      quoteMsg: 'Short description of the watch or jewelry', quoteMsgPh: 'Brand, model, the fault, how long it has been stopped...',
      qOra: 'Watch repair or servicing', qElem: 'Battery or strap replacement', qAntik: 'Antique clock restoration', qEkszer: 'Jewelry sale or repair',
      quoteSend: 'Write the email', quoteCopy: 'Copy text', quoteCall: 'I would rather call',
      quoteNote: 'The button opens your email app with the prepared message. If that does not work, copy the text or call us.',
      quoteSubject: 'Quote request from the website',
      quoteIntro: 'Dear Mr Diószeghy, I would like a quote for the following work.',
      quoteServiceLabel: 'Service', quoteNameLabel: 'Name', quoteContactLabel: 'Contact', quoteMsgLabel: 'Description',
      quoteCopied: 'The message is on your clipboard. Paste it into an email or send it using the contact details provided.',
      quoteOpened: 'Your email app should have opened. If it did not, use the copy button or call us.',
      quoteCopyFail: 'Copying did not work. Select and copy the text manually.',
      hrEyebrow: 'Opening hours', hrH2: 'When to find us',
      dMon: 'Monday', dTue: 'Tuesday', dWed: 'Wednesday', dThu: 'Thursday', dFri: 'Friday',
      dLunch: 'Lunch break', dSat: 'Saturday', dSun: 'Sunday', closed1: 'closed', closed2: 'closed',
      hnT: 'The “Out for lunch” sign',
      hnP: 'If you find the „Ebédelni mentem” (out for lunch) sign on the door around midday, do not turn away: we reopen at 13:30 and look forward to seeing you. You can also reach us by phone during the break.',
      faqEyebrow: 'Frequently asked questions', faqH2: 'Before you bring in your watch',
      faqP: 'The key answers in one place. If your question is not here, feel free to call.',
      faq1Q: 'How much does a battery replacement cost?', faq1A: 'The price depends on the watch model and the part required. When you drop it off, we tell you what is needed and what it costs before any work begins.',
      stepEyebrow: 'How we work', stepH2: 'Four steps until the watch runs again',
      stepP: 'No surprises: at every stage you know what is happening to your watch, and what it costs.',
      step1T: 'Bring it in', step1D: 'Come by during opening hours at Lajos utca 43. If you are planning a bigger job, call ahead so there is time to look at it properly.',
      step2T: 'Inspection and price', step2D: 'The master examines the watch and explains what is wrong, what needs doing and what it costs, before any work starts.',
      step3T: 'The repair', step3D: 'Cleaning, oiling, a new part, strap or battery: the work happens in the workshop, by hand, not on an assembly line.',
      step4T: 'Collection', step4D: 'The master hands the finished watch back, set and running, and tells you what to look out for in the years ahead.',
      faq2Q: 'Can I wait for a battery or strap change?', faq2A: 'Many straightforward jobs can be done while you wait, and customers mention several such cases. The exact time depends on the model and the fitting, so it is worth calling ahead.',
      faq3Q: 'Do you repair mechanical watches?', faq3A: 'Yes. Complete disassembly, cleaning, oiling and regulation of mechanical movements is part of the workshop’s work.',
      faq4Q: 'Do you take on old wall and pendulum clocks?', faq4A: 'Yes, the workshop repairs and restores table, wall, pendulum and pocket watches while preserving their original character.',
      faq5Q: 'Will I know the repair price in advance?', faq5A: 'Yes. After inspection and before the repair starts, we agree on the work needed and the expected cost.',
      faq6Q: 'Where is the shop?', faq6A: '43 Lajos Street, 1036 Budapest, in Óbuda. The entrance is a clearly visible deep blue door. Open weekdays 10:00 to 17:00, with a lunch break from 12:30 to 13:30.',
      ctEyebrow: 'Contact', ctH2: 'Drop in, or give us a call',
      addrL: 'Address', hrsL: 'Opening hours', hrsV: 'Monday – Friday: 10:00 – 12:30 and 13:30 – 17:00', telL: 'Phone',
      mapLoad: 'Load map', mapLoadNote: 'The map only loads when you ask for it, so the page stays fast.',
      mapTitle: 'Map: Diószeghy Péter Órás, 43 Lajos Street, 1036 Budapest',
      fine: 'Sample website, built for presentation purposes. 3D watch model: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch" target="_blank" rel="noopener">Chronograph Watch</a>, © Darmstadt Graphics Group GmbH, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, a Khronos Group sample asset. Macro photographs are atmospheric illustrations.',
      footNav: 'Sitemap', footLegal: 'Reviews on this page come from the public Google listing; the English versions are translations.',
      watchAlt: 'Gold chronograph wristwatch, 3D model'
    }
  };
  var HTML_KEYS = { abP2: true, spotP1: true, fine: true };
  var ATTR_KEYS = { quoteNamePh: ['quoteName', 'placeholder'], quoteContactPh: ['quoteContact', 'placeholder'], quoteMsgPh: ['quoteMsg', 'placeholder'] };
  var MAPS_URL = 'https://www.google.com/maps/place/Di%C3%B3szeghy+P%C3%A9ter+%C3%93r%C3%A1s/@47.528322,19.039046,17z/data=!4m8!3m7!1s0x4741d9565b118ae5:0xae04066f14e3f646!8m2!3d47.528322!4d19.039046!9m1!1b1!16s%2Fg%2F11c2y54095?entry=ttu';
  var lang = 'hu';
  try { var saved = localStorage.getItem('dio-lang'); if (saved === 'en' || saved === 'hu') lang = saved; } catch (e) { }

  function fmtNum(v, dec) {
    var s = v.toFixed(dec);
    return lang === 'hu' ? s.replace('.', ',') : s;
  }
  function dict() { return I18N[lang]; }

  function applyLang() {
    var d = dict();
    document.documentElement.lang = lang;
    document.title = d._title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', d._desc);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] == null) return;
      if (HTML_KEYS[k]) el.innerHTML = d[k]; else el.textContent = d[k];
    });
    Object.keys(ATTR_KEYS).forEach(function (k) {
      var pair = ATTR_KEYS[k];
      var el = document.getElementById(pair[0]);
      if (el) el.setAttribute(pair[1], d[k]);
    });
    document.getElementById('btnHu').classList.toggle('on', lang === 'hu');
    document.getElementById('btnEn').classList.toggle('on', lang === 'en');
    document.getElementById('btnHu').setAttribute('aria-pressed', lang === 'hu' ? 'true' : 'false');
    document.getElementById('btnEn').setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    var range = document.getElementById('expRange');
    if (range) range.setAttribute('aria-label', d.expSlider);
    var play = document.getElementById('expPlay');
    if (play) play.setAttribute('aria-label', d.expPlayAria);
    document.querySelectorAll('.gl-stage canvas, .exp-stage canvas').forEach(function (c) {
      c.setAttribute('aria-label', d.watchAlt);
    });
    var ratingNum = document.querySelector('.rating-num');
    if (ratingNum) ratingNum.textContent = fmtNum(4.6, 1);
    var revBig = document.querySelector('.rev-score .big');
    if (revBig) revBig.textContent = fmtNum(4.6, 1);
    var chipRating = document.getElementById('chipRating');
    if (chipRating) chipRating.textContent = fmtNum(4.6, 1) + ' ★';
    var vLabels = [d.vWhite, d.vGold, d.vGreen, d.vRed];
    document.querySelectorAll('.variant-dot').forEach(function (b, i) {
      if (!vLabels[i]) return;
      b.setAttribute('aria-label', vLabels[i]);
      b.setAttribute('title', vLabels[i]);
    });
    var vGroup = document.querySelector('.variants');
    if (vGroup) vGroup.setAttribute('aria-label', d.variantLabel);
    var viewGroup = document.querySelector('.view-switch');
    if (viewGroup) viewGroup.setAttribute('aria-label', d.viewLabel);
    document.querySelectorAll('[data-count]').forEach(function (el) {
      if (el.dataset.done) el.textContent = fmtNum(parseFloat(el.dataset.count), parseInt(el.dataset.dec || '0', 10));
    });
    renderStatus();
    document.dispatchEvent(new CustomEvent('dio-lang'));
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('dio-lang', l); } catch (e) { }
    applyLang();
  }
  document.getElementById('btnHu').addEventListener('click', function () { setLang('hu'); });
  document.getElementById('btnEn').addEventListener('click', function () { setLang('en'); });

  /* open / closed status, always Europe/Budapest */
  function budapestNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Budapest', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
      return { day: dayMap[o.weekday], m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) {
      var n = new Date();
      return { day: n.getDay(), m: n.getHours() * 60 + n.getMinutes() };
    }
  }
  function shopStatus() {
    var bp = budapestNow(), day = bp.day, m = bp.m;
    var wd = day >= 1 && day <= 5;
    if (wd && m >= 600 && m < 750) return { cls: 'open', hu: 'Nyitva · ebédszünet 12:30-tól', en: 'Open now · lunch break from 12:30' };
    if (wd && m >= 810 && m < 1020) return { cls: 'open', hu: 'Nyitva · zárás 17:00-kor', en: 'Open now · closes at 17:00' };
    if (wd && m >= 750 && m < 810) return { cls: 'lunch', hu: 'Ebédszünet · nyitás 13:30-kor', en: 'Lunch break · reopens at 13:30' };
    if (wd && m < 600) return { cls: '', hu: 'Zárva · nyitás ma 10:00-kor', en: 'Closed · opens today at 10:00' };
    if (day === 5 && m >= 1020) return { cls: '', hu: 'Zárva · nyitás hétfőn 10:00-kor', en: 'Closed · opens Monday at 10:00' };
    if (wd && m >= 1020) return { cls: '', hu: 'Zárva · nyitás holnap 10:00-kor', en: 'Closed · opens tomorrow at 10:00' };
    return { cls: '', hu: 'Zárva · nyitás hétfőn 10:00-kor', en: 'Closed · opens Monday at 10:00' };
  }
  function renderStatus() {
    var s = shopStatus(), txt = lang === 'hu' ? s.hu : s.en;
    [['statusPill', 'statusTxt'], ['statusPill2', 'statusTxt2']].forEach(function (pair) {
      var pill = document.getElementById(pair[0]), t = document.getElementById(pair[1]);
      if (!pill || !t) return;
      pill.className = 'status-pill' + (s.cls ? ' ' + s.cls : '');
      t.textContent = txt;
    });
    var ht = document.getElementById('heroToday');
    if (ht) {
      var d = dict(), day = budapestNow().day;
      if (day >= 1 && day <= 5) {
        ht.innerHTML = '<b>' + d.heroToday + ':</b>&nbsp;10:00–12:30 ' + d.heroAnd + ' 13:30–17:00 · Lajos u. 43, 1036 Budapest';
      } else {
        ht.innerHTML = '<b>' + d.heroClosedToday + '</b> · Lajos u. 43, 1036 Budapest';
      }
    }
    var rows = document.querySelectorAll('.hours-card .hrow');
    var day = budapestNow().day;
    rows.forEach(function (row, i) { row.classList.toggle('today', day >= 1 && day <= 5 && i === day - 1); });
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* nav, progress, mobile menu */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('scrollProgress');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      nav.classList.toggle('scrolled', scrollY > 12);
      if (progress) {
        var max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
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
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? dict().menuClose : dict().menuOpen);
    document.body.classList.toggle('menu-open', open);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!mobileMenu.classList.contains('open')); });
  if (mobileMenu) mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', function () { if (innerWidth >= 1180) setMenu(false); }, { passive: true });

  /* reveal on scroll */
  var rvEls = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    rvEls.forEach(function (el) { io.observe(el); });
  } else rvEls.forEach(function (el) { el.classList.add('in'); });
  setTimeout(function () {
    rvEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight + 100) el.classList.add('in');
    });
  }, 3000);

  /* count-up stats */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      cio.unobserve(el);
      var target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10);
      if (reduce) { el.textContent = fmtNum(target, dec); el.dataset.done = '1'; return; }
      var t0 = performance.now(), dur = 1300;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
        el.textContent = fmtNum(target * ease, dec);
        if (p < 1) requestAnimationFrame(tick);
        else { el.dataset.done = '1'; el.textContent = fmtNum(target, dec); }
      })(t0);
    });
  }, { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

  /* marquee */
  var mq = document.getElementById('mqTrack');
  if (mq) mq.innerHTML += mq.innerHTML;

  /* subtle parallax on the real shop photo */
  var door = document.getElementById('doorFrame');
  if (door && !reduce) {
    var doorTick = false;
    addEventListener('scroll', function () {
      if (doorTick) return;
      doorTick = true;
      requestAnimationFrame(function () {
        var r = door.getBoundingClientRect();
        if (!(r.bottom < 0 || r.top > innerHeight)) {
          var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
          door.style.transform = 'translateY(' + (p * -14) + 'px)';
        }
        doorTick = false;
      });
    }, { passive: true });
  }

  /* 3D controls: variant dots + camera presets */
  var variantButtons = Array.prototype.slice.call(document.querySelectorAll('[data-variant]'));
  variantButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-variant'), 10);
      window.__dioVariant = idx;
      variantButtons.forEach(function (b) { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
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
  document.querySelectorAll('[data-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-view]').forEach(function (b) { b.classList.toggle('on', b === btn); });
      document.dispatchEvent(new CustomEvent('dio-view', { detail: btn.getAttribute('data-view') }));
    });
  });

  /* service cards preselect the quote form */
  document.querySelectorAll('[data-quote-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var value = a.getAttribute('data-quote-service');
      var radio = document.querySelector('input[name="service"][value="' + value + '"]');
      if (radio) radio.checked = true;
    });
  });

  /* quote builder: opens the visitor's own email app, nothing is uploaded */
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
    var name = document.getElementById('quoteName').value.trim();
    var contact = document.getElementById('quoteContact').value.trim();
    var msg = document.getElementById('quoteMsg').value.trim();
    return [
      d.quoteIntro, '',
      d.quoteServiceLabel + ': ' + serviceLabel(selectedService()),
      d.quoteNameLabel + ': ' + name,
      d.quoteContactLabel + ': ' + contact,
      d.quoteMsgLabel + ': ' + (msg || '-'), '',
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
      var subject = encodeURIComponent(dict().quoteSubject);
      var body = encodeURIComponent(quoteText());
      showQuoteStatus('quoteOpened');
      window.location.href = 'mailto:dioszeghypeter@freemail.hu?subject=' + subject + '&body=' + body;
    });
    var copyBtn = document.getElementById('quoteCopy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      if (!form.reportValidity()) return;
      var text = quoteText();
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { }
        ta.remove();
        showQuoteStatus(ok ? 'quoteCopied' : 'quoteCopyFail');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showQuoteStatus('quoteCopied'); }, fallbackCopy);
      } else fallbackCopy();
    });
  }

  /* click-to-load map: saves a third-party request until the visitor asks */
  var mapBtn = document.getElementById('mapLoad');
  if (mapBtn) {
    mapBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var frame = document.getElementById('mapFrame');
      if (!frame || frame.querySelector('iframe')) return;
      var iframe = document.createElement('iframe');
      iframe.title = dict().mapTitle;
      iframe.loading = 'lazy';
      iframe.src = 'https://www.openstreetmap.org/export/embed.html?bbox=19.0269%2C47.5194%2C19.0509%2C47.5374&layer=mapnik&marker=47.528364%2C19.038912';
      frame.appendChild(iframe);
      frame.classList.add('loaded');
      mapBtn.remove();
      var note = document.getElementById('mapNote');
      if (note) note.remove();
    });
  }

  /* active section in desktop nav */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    navLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec) sectionObserver.observe(sec);
    });
  }

  /* footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  applyLang();
})();