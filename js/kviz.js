// Kviz: [vprašanje, [pravilen, napačni …], razlaga]. Pravilni je prvi, stran jih premeša. Neobvezno 4. mesto: ime slike.
const KVIZ={
napake:[
['Učenec v mreži ne prizna polovice, ker obarvani del ni strnjen. Za katero napako gre?',['Prototipsko','Preširoko posploševanje','Proces–objekt','Naključno'],'Njegova predstava polovice je preozka, prizna le tipične prikaze.','polovica'],
['»0,12 · 100 = 0,1200.« Kaj je vir napake?',['Preširoko posploševanje','Prototipska napaka','Matematični model','Površnost'],'Pravilo o dopisovanju ničel velja le za naravna števila.'],
['»6 deljeno s polovico je 3.« Katera vrsta napake je to?',['Napaka matematičnega modela (jezik)','Prototipska napaka','Proces–objekt','Izvedbena napaka'],'Vsakdanje »deliti s polovico« učenec prevede v »na polovico«.'],
['Učenec napake ob ponovnem pregledu ne prepozna in jo ponavlja. Kaj sklepaš?',['Da ima napačno predstavo','Da je bil površen','Da je naloga prelahka','Da naloga zakriva predstavo'],'Sistematična napaka kaže na napačno predstavo.'],
['Katera naloga napačne predstave o šestkotniku najverjetneje odkrije?',['Obkroži vse šestkotnike med pravilnimi, nekonveksnimi in zasukanimi liki ter utemelji.','Nariši šestkotnik.','Koliko stranic ima šestkotnik?','Obkroži pravilni šestkotnik med krogom in trikotnikom.'],'Netipični primeri in utemeljitev razkrijejo, kako učenec razume pojem.'],
['Pri kateri tehniki učenci stopijo proti središču, če se s trditvijo strinjajo?',['Soočanje v krogu','Razvrščanje kart','Stolpčni prikaz mnenj','Razloži in zamenjaj'],'Notranji učenci se nato obrnejo k zunanjim in nastanejo skupinice za diskusijo.'],
['49 % učencev je zanikalo, da je okvir tretjina. Zakaj?',['Odgovarjali so, ali je celota razdeljena na tretjine.','Niso znali prešteti kvadratkov.','Okvir ni tretjina.','Zamenjali so tretjino in četrtino.'],'Vprašanje »Ali je del tretjina« so zamenjali z vprašanjem o razdelitvi celote.','okvir'],
['Zapis 3 + 2 = ? učenec bere »koliko je«. Katero pojmovanje enačaja je to?',['Procesno','Strukturno','Relacijsko','Simetrično'],'Enačaj razume kot ukaz za izračun, ne kot relacijo enakosti.']],
cela:[
['Koliko ničelnih parov moraš dodati, da z žetoni prikažeš 4 − (−3)?',['3','4','7','1'],'Odvzeti moraš 3 negativne žetone, zato dodaš 3 pare.'],
['Kateri model je najmanj uporaben za −4 − 3?',['Statični linearni model','Dvobarvni žetoni','Hoja z obračanjem','Preprosto gibanje v levo'],'Pokaže razdaljo 7, ne pa predznaka rezultata −7.','lin3'],
['V zapisu −(−5) je prvi minus:',['simetrična funkcija','unarna funkcija','binarna funkcija','znak za odštevanje'],'Označuje nasprotno vrednost števila −5.'],
['Pri računu 8 + (−6) z modelom hoje z obračanjem:',['gremo vzvratno, ne da bi se obrnili','se obrnemo in gremo naprej','se obrnemo in gremo vzvratno','gremo naprej'],'Seštevanje: brez obračanja. Negativno število: vzvratno.'],
['Učenci, ki so (−3) − (−8) reševali samo z metaforo:',['so vsi odgovorili −11','so bili 83 % uspešni','so vsi rešili pravilno','so odgovorili 5'],'Uspešni so bili vsi, ki so račun najprej formalno preoblikovali v (−3) + 8.'],
['Kaj je količinski model?',['Stanje na bančnem računu','Dvigalo','Časovna os','Temperatura'],'Denar in dolg sta količini nasprotne kakovosti. Ostalo so metafore gibanja.'],
['Za katero operacijo množica celih števil ni zaprta?',['Deljenje','Seštevanje','Odštevanje','Množenje'],'Zaprtost za deljenje (razen z 0) prinesejo racionalna števila.']],
ulomki:[
['»3 čokolade razdelimo med 8 otrok.« Kateri vidik je {3/8}?',['Kvocient','Operator','Razmerje','Merjenje'],'Ulomek je rezultat deljenja 3 : 8.'],
['»Poišči {3/4} od 20.« Kateri vidik je to?',['Operator','Kvocient','Merjenje','Razmerje'],'Ulomek deluje na količino 20 kot funkcija.'],
['Sedem ljudi poje po kos obeh pic, vsaka ima 12 kosov. Učenec odgovori {14/12}. Kaj je narobe?',['Celota je napačno opredeljena','Misli aditivno','Ne zna prešteti kosov','Nič, odgovor je pravilen'],'Celota sta obe pici, 24 kosov. Učenec sicer misli multiplikativno.','pica14'],
['Učenec vsako tretjino v štirih tretjinah preimenuje v četrtino. Na kateri ravni je (Hackenberg)?',['Raven 2','Raven 1','Raven 3','Raven 4'],'Ulomkov, večjih od 1, še ne razume.','trak43'],
['Pravokotnik je {3/4} celote. Kako ga razdeliš, da narišeš celoto?',['Na 3 enake dele','Na 4 enake dele','Na 7 enakih delov','Na 12 enakih delov'],'Vsak od treh delov je četrtina, dodamo še enega. 18 % osmošolcev ga napačno razdeli na 4.'],
['Cvetlica z 8 cm zraste na 10 cm, druga z 12 na 15 cm. Učenec: »Rasli sta enako hitro.« Kako misli?',['Multiplikativno','Aditivno','Absolutno','Naključno'],'Obe sta zrasli za četrtino začetne višine.','cvetlici'],
['Kateri zapis je v obliki ulomka, a ni racionalno število?',['{√2/2}','{−3/4}','{0/5}','{8/2}'],'Števec ni celo število in vrednost je iracionalna.'],
['Kateri model je najprimernejši za urejanje ulomkov po velikosti?',['Številska os','Krožni izseki','Množica predmetov','Geoplošča'],'Dolžinski modeli podpirajo pogled na ulomek kot število.']],
operacije:[
['Kateri par sodi v 2. korak veriženja pri seštevanju?',['{7/10} + {3/5}','{2/5} + {4/5}','{1/2} + {2/5}','{1/3} + {1/4}'],'Zamenjati moramo le en ulomek: {3/5} = {6/10}.','verizenje'],
['Kateri razmislek je najhitrejši za {5/3} in {5/8}?',['Prvi je večji od 1, drugi manjši','Skupni imenovalec 24','Pretvorba v decimalna zapisa','Primerjava s polovico'],'Referenčna vrednost 1 takoj loči ulomka.'],
['Deljenje {3/4} : {1/8} kot štafeta (vsak teče {1/8} km) je:',['kvocientno','partitivno','aditivno','skalarno'],'Velikost dela je znana, iščemo število tekačev: 6.'],
['Zakaj {2/3} + {1/4} ne moremo sešteti neposredno?',['Ker so delčki različno veliki','Ker sta števca različna','Ker je vsota večja od 1','Ker sta ulomka okrajšana'],'Tretjin in četrtin ne moremo prešteti skupaj.'],
['Kaj v mreži za {3/4} · {2/3} pove zmnožek imenovalcev?',['Število vseh delčkov','Število obarvanih delčkov','Velikost celote','Skupni imenovalec vsote'],'4 vrstice in 3 stolpci dajo 12 delčkov.','mnozenje'],
['Enakovrednost ulomkov z množico žetonov pokažemo tako, da:',['kloniramo enako vrstico','rišemo črte čez žetone','odstranimo žeton','zamenjamo barve'],'Pri ploskovnem modelu dodamo črte, pri množici vrstice.','modeli3'],
['»Ni mogoče, ker je {3/5} več kot {1/3}.« Katera predstava je v ozadju?',['Množenje vedno poveča','Krajše je večje','Ulomek je le del celote','Enačaj pomeni rezultat'],'Stranica naj ne bi mogla biti večja od ploščine.']],
decimalna:[
['Učenec uredi 0,4 < 0,40. Katera predstava je to?',['Vloga ničle','Ulomek','Naravno število: krajše je večje','Aditivno mišljenje'],'Misli, da ničla na desni poveča vrednost.','decmreza'],
['Pri skrivnih decimalkah izbere 0,□ kot večje. Kaj kaže odgovor?',['Predstavo »ulomek«','Predstavo »naravna števila«','Vlogo ničle','Pravilno razumevanje'],'Krajše je večje, ker so delčki večji.'],
['Kateri ulomek sodi v 3. korak pretvarjanja?',['{1/3}','{1/4}','{7/10}','{1/25}'],'Ne moremo ga razširiti na desetiški imenovalec, zato delimo.'],
['352 + {5/100} zapisano z decimalnim številom?',['352,05','352,5','3,57','352,005'],'Pet stotin. 352,5 pove, da učenec ne loči desetin in stotin.'],
['Katera reprezentacija najbolje pokaže, da je med 0,5 in 0,6 neskončno števil?',['Številska os s povečavo','Stotični kvadrat','Delilni krog','Dienesove kocke'],'Os lahko povečujemo brez konca, stotični kvadrat je omejen na stotine.','zoom'],
['57 otrok je 38 % udeležencev. Kateri tip naloge je to?',['Neznana celota','Neznan delež','Neznan odstotek','Kvalitativna primerjava'],'Iščemo celoto: 57 : 0,38 = 150.'],
['Koliko učilnic za 90 otrok, če gre v eno 21? Zakaj 5?',['Kontekst zahteva zaokrožitev navzgor','90 : 21 je bližje 5','Pravilo za zaokroževanje','Deljenje je partitivno'],'90 : 21 je približno 4,29, a štirje prostori ne zadoščajo.']],
razmerja:[
['V razredu je dečkov in deklic v razmerju 4 : 3. Kolikšen del razreda so dečki?',['{4/7}','{4/3}','{3/4}','{3/7}'],'Del : del moramo pretvoriti v del : celota.'],
['Avtomobili na kvadratni kilometer so:',['zunanje razmerje','del : del','del : celota','skalarno razmerje'],'Primerjamo raznovrstni količini.'],
['Kaj je pri vseh podobnih pravokotnikih enako?',['Notranje razmerje stranic','Zunanje razmerje','Razlika stranic','Koeficient podobnosti'],'Zunanje razmerje je za vsak par drugačno.','podobna'],
['4 srajce se posušijo v 10 urah. 6 srajc?',['10 ur, konstanta','15 ur, premo','12 ur, aditivno','6,7 ure, obratno'],'Vse srajce se sušijo hkrati.'],
['Danes več piškotov deli več prijateljev. Koliko dobi vsak?',['Ne moremo določiti','Več','Manj','Enako'],'Obe količini rasteta, zato potrebujemo številke.'],
['»V obeh vrčih je ena voda več, zato sta enaka.« Kako sklepa učenec?',['Aditivno','Multiplikativno','Kvalitativno','Pravilno'],'Gleda razliko namesto razmerja.','vrca'],
['Naloga »6 : 9 = 2 : x« sodi med:',['naloge z manjkajočo vrednostjo','kvantitativno primerjavo','kvalitativno primerjavo','naloge o konstanti'],'Znane so tri količine, iščemo četrto.']],
odvisnost:[
['»2 radirki 4 €, še 2 radirki še 4 €, torej 4 radirke 8 €.« Katera strategija je to?',['Dograjevanje','Sklepanje gor/dol','Redukcija na enoto','Razmerje'],'Postopno prišteva enake količine.'],
['G. Nizki: 4 vžigalice ali 6 sponk. G. Visoki: 6 vžigalic. Tipičen napačen odgovor?',['8 sponk','9 sponk','12 sponk','10 sponk'],'Učenec prišteje 2. Pravilno je 9.','nizki'],
['Kateri korak je prvi pri obravnavi odvisnosti?',['Identifikacija količin','Graf','Preglednica','Predpis y = kx'],'Najprej ugotovimo, kateri količini nastopata.'],
['Kaj je konstanta v nalogi »6 delavcev konča v 4 urah, koliko ur potrebujeta 2«?',['Količina dela','Število delavcev','Čas','Razlika med delavci in urami'],'Delo je 24 delovnih ur, čas in delavci se spreminjajo obratno.'],
['Katera strategija je formalna?',['Redukcija na enoto','Podvajanje','Dograjevanje','Fleksibilna uporaba enot'],'Formalni sta še razmerje oziroma enakost razmerij.'],
['Kaj je k v grafu premega sorazmerja?',['Naklon premice','Presečišče z osjo y','Dolžina premice','Največja vrednost'],'V predpisu je konstanta, v preglednici stalni količnik.','premoobr'],
['Knjiga ima 300 strani pri razmiku 15 mm. Pri 12 mm?',['240 strani','375 strani','297 strani','303 strani'],'Manjši razmik pomeni manj strani, premo sorazmerje.']],
algebra:[
['Učenec: 2b + 4a + 3 = 9ab. Katero pojmovanje?',['Ignoriranje črke','Črka kot objekt','Fiksiranje vrednosti','Posplošeno število'],'Sešteje števila, črki pa le prepiše.'],
['c + d = 10 in c < d. Odgovor »c = 10 − d« kaže pojmovanje črke kot:',['spremenljivke','neznanke','posplošenega števila','objekta'],'Učenec vidi medsebojno odvisnost.'],
['»7n + 22 = 109 in 7z + 22 = 109, večji je z.« Kaj učenec narobe razume?',['Vrednost veže na črko (abecedo)','Ignorira črko','Enačaj bere kot relacijo','Misli funkcijsko'],'Ime črke ne vpliva na vrednost, obe rešitvi sta enaki.'],
['»Vsak naslednji člen je za 4 večji« je:',['rekurzivno posploševanje','simbolno posploševanje','funkcijsko posploševanje','faktično posploševanje'],'Opisuje relacijo med zaporednima členoma.','mize'],
['Koliko kvadratkov ima 100. oblika zaporedja 7, 10, 13 …?',['304','307','300','700'],'3 · 100 + 4 = 304.','lvzorec'],
['Zakaj je pri trikotniku s stranico n uspešnost 94 %, pri lomljeni črti le 38 %?',['V trikotniku črko obravnavajo kot ime stranice','Trikotnik ima manj stranic','Lomljena črta ima decimalne dolžine','Pri trikotniku je n = 3'],'Pri lomljeni črti mora n nastopati kot število delov.','crke'],
['Katero vprašanje je algebrsko?',['Kakšne barve je n-ti kvadrat?','Kakšne barve je 11. kvadrat?','Koliko kvadratov je v 3. členu?','Koliko je rumenih na sliki?'],'Zahteva posplošitev.']],
enacbe:[
['Pri kateri enačbi enačaja ne moremo več razumeti kot operatorja?',['3x + 4 = 2x + 9','3x + 4 = 19','3 + 4 = 7','2x − 5 = 7'],'Na obeh straneh je proces z neznanko.','enacaji'],
['Učenec 2x + 5 = 19 reši tako: 19 − 5 = 14, 14 : 2 = 7. Katera metoda?',['Premislek (reverzibilno sklepanje)','Preglednica','Ekvivalentno preoblikovanje','Dolžinski model'],'Razveljavlja operacije v obratnem vrstnem redu.'],
['Katera enačba je identična?',['3(x + 2) = 3x + 6','2(x + 3) = 2x + 8','3x = 0','x + 1 = x'],'Velja za vsak x.'],
['»Ne vem, koliko je 8x, kako naj ga odštejem?« Kaj učencu manjka?',['Strukturno pojmovanje izraza','Računska spretnost','Poznavanje negativnih števil','Pravilo za množenje'],'8x vidi kot neizveden proces, ne kot objekt.'],
['Kaj pri dolžinskem modelu ustreza enačaju?',['Enako dolga trakova','Barva trakov','Število delov','Smer branja'],'Trak x + x + 12 je enako dolg kot trak 28.','dolzinski'],
['Katera metoda je po UN 2025 predvidena v 6. razredu?',['Premislek in preglednica','Ekvivalentno preoblikovanje','Sistem enačb','Grafična'],'Ekvivalentno preoblikovanje pride v 7. razredu.']],
funkcije:[
['Učenec graf 2x + 3 nariše tako, da premakne graf 2x za 3 navzgor. Stopnja po Sfardovi?',['Reifikacija','Interiorizacija','Kondenzacija','Vizualizacija'],'Funkcija je objekt, na katerem izvaja transformacijo.','sfard'],
['Učenec izračuna pet točk in jih poveže. Stopnja?',['Interiorizacija','Kondenzacija','Reifikacija','Abstrakcija'],'Izvaja postopek korak za korakom.'],
['Kateri prikaz ni funkcija?',['Original ima dve sliki','Dva originala imata isto sliko','Element kodomene ni slika','Vsak original ima svojo sliko'],'Vsak original mora imeti natanko eno sliko.','funpusc'],
['Kaj je pri »zelo veliko kopij« število kopij x?',['Spremenljivka','Neznanka','Konstanta','Objekt'],'Zanima nas odnos med stroškom in številom kopij.'],
['Smiselni prvi korak pri reprezentacijah?',['Zgodba, nato preglednica','Predpis, nato graf','Graf, nato zgodba','Definicija, nato predpis'],'Kontekst podpira konceptualno razumevanje.','repr'],
['Zakaj točk pri Markovih poskokih ne povežemo v premico?',['Ker ploskamo le celo število krat','Ker funkcija ni linearna','Ker nima predpisa','Ker k ni znan'],'Domena so naravna števila.']],
ravninska:[
['»Kvadrat ni pravokotnik, ker ima vse stranice enake.« Stopnja?',['2. stopnja','1. stopnja','3. stopnja','4. stopnja'],'Pozna lastnosti, a razvršča ekskluzivno.','vanhiele'],
['»To je pravokotnik, ker je kot vrata.« Stopnja?',['1. stopnja','2. stopnja','3. stopnja','4. stopnja'],'Presoja po videzu.'],
['Kaj zadošča, da je štirikotnik romb?',['Diagonali se razpolavljata in sta pravokotni','Diagonali sta enako dolgi','Diagonali sta pravokotni','Ena diagonala razpolavlja drugo'],'Samo pravokotnost ne zadošča, saj jo ima tudi deltoid.'],
['Učenec trikotnik AEC najde tako, da pravokotnik v mislih razreže. Duval?',['Operativno (OA)','Sekvenčno (SA)','Zaznavno (PA)','Diskurzivno (DA)'],'Lik razstavi in znova sestavi.','duval'],
['Izmerim kote petih trikotnikov in povsod dobim 180°. Kakšna utemeljitev je to?',['S primeri, nima verifikacijske vrednosti','Generični dokaz','Formalni dokaz','Vizualni dokaz'],'Primeri trditve ne dokažejo za vse trikotnike.'],
['»7 + 8 + 9: od 9 vzamem 1 in jo dam 7. To gre vedno.« Kakšen dokaz je to?',['Generični','Formalni','Enaktivni','Z avtoriteto'],'Konkreten primer pokaže splošni način sklepanja.'],
['Kateri dokaz a² − b² = (a + b)(a − b) je manipulativni?',['Preoblikovanje izraza','Razrez papirnatega kvadrata','Slika brez besed','Vstavljanje števil'],'Manipulira s simboli.','razlikakv']],
merjenje:[
['Vsak učenec izmeri mizo s svojimi dlanmi. Kateri korak je to?',['Relativna nestandardna enota','Konstantna nestandardna enota','Standardna enota','Primerjanje'],'Dlani so različno velike.','koraki'],
['Ploščino prekrijemo z enakimi samolepilnimi lističi. Kateri korak?',['Konstantna nestandardna enota','Relativna nestandardna enota','Standardna enota','Primerjanje'],'Enote so enake, a niso dogovorjene.'],
['V trapez z osnovnicama 10 in 6 ter višino 4 vrišemo največji pravokotnik. Ploščina?',['24','40','32','64'],'Pravokotnik ima stranici c = 6 in v = 4. Trapez ima 32.'],
['Lik, v katerega se zloži krog, ima stranici:',['πr in r','2πr in r','πr in 2r','r² in π'],'Daljša stranica je polovica obsega.','krog'],
['Rezultat merjenja je v splošnem:',['realno število','naravno število','celo število','vedno večkratnik enote'],'Merimo zvezno količino.'],
['Deltoid z diagonalama 6 in 10 ima ploščino:',['30','60','16','15'],'e · f : 2.'],
['»Koliko tehta buča? Vem, da vreča moke tehta 1 kg.« Strategija?',['Referenčna vrednost','Delitev z 2','Merjenje','Štetje'],'Primerja z znano količino.']],
prostorska:[
['Predmet miruje, učenec si zamisli pogled od zadaj. Predstava?',['Orientacija','Mentalna rotacija','Mentalna transformacija','Zaznava'],'Premakne zorni kot, ne predmeta.','predstave'],
['Zlaganje mreže v kocko je:',['mentalna transformacija','mentalna rotacija','orientacija','zaznava'],'Premikamo posamezne dele objekta.'],
['Kocka 4 × 4 × 4 je pobarvana. Koliko malih kock ima natanko 2 pobarvani ploskvi?',['24','8','12','32'],'12 robov s po 2 kockama.'],
['Kaj drži več: list A4, zvit v visok ali v nizek valj?',['Nizek in širok','Visok in ozek','Oba enako','Odvisno od papirja'],'Polmer v prostornini nastopa s kvadratom.'],
['Prelivanje iz piramide v prizmo pokaže razmerje:',['1 : 3','1 : 2','2 : 3','1 : 4'],'Pri enaki osnovni ploskvi in višini.','prizma'],
['Učenec za cev zapiše V = π(R − r)²v. Zakaj je narobe?',['Razlika kvadratov ni kvadrat razlike','Pozabil je višino','Moral bi sešteti','Polmer bi moral deliti z 2'],'Pravilno je π(R² − r²)v.'],
['Kaj v analogiji s pravokotnikom pove višina kvadra?',['Število plasti','Število kock v plasti','Površino','Dolžino roba'],'Osnovna ploskev pove, koliko kock je v eni plasti.','plasti']]
};
// Razvrščanje: hitro prepoznavanje. p: [besedilo, indeks pravilne skupine, razlaga]
const VRSTE=[
{id:'viri',t:'Vir napačne predstave',s:'Model, prototip, posplošitev ali proces–objekt?',ch:'napake',sk:['Matematični model','Prototipska napaka','Preširoko posploševanje','Proces–objekt'],p:[
['»Ta lik ni kvadrat, ker stoji na oglišču.«',1,'Kvadrat pozna le v tipični legi.'],['»{1/2} + {2/3} = {3/5}«',2,'Pravilo seštevanja naravnih števil prenese na ulomke.'],['»6 deljeno s polovico je 3.«',0,'Vir je vsakdanji jezik kot model.'],['»3 + 2 = 5 = 5 + 1 = 6«',3,'Enačaj bere kot ukaz za naslednji korak.'],['»0,375 je večje od 0,97.«',2,'Primerja kot naravni števili.'],['»Če je a = 3, je 6a enako 63.«',0,'Vir je zapis, prebran po mestni vrednosti.'],['»To ni četrtina, ker deli niso skladni.«',1,'Prizna le tipične razdelitve.'],['»Rezultat 2x + 3 ni končan, manjka številka.«',3,'Izraz vidi le kot proces.'],['»Množenje vedno poveča.«',2,'Velja za naravna števila, večja od 1.'],['»Premici sta vzporedni le, če sta vodoravni.«',1,'Pozna le tipično lego.'],['»−5 ni število, ker moram nekaj odšteti.«',3,'Minus vidi le kot operacijo.'],['»Ta trikotnik nima višine, ker bi bila zunaj.«',1,'Višino si predstavlja le znotraj lika.']]},
{id:'crka',t:'Pojmovanje črke',s:'Kaj učencu pomeni črka?',ch:'algebra',sk:['Fiksiranje','Objekt','Ignoriranje','Nadomestilo','Neznanka','Posplošeno število','Spremenljivka'],p:[
['5a + 3 = 8',2,'Črko je izpustil.'],['3j + 2b pomeni 3 jabolka in 2 banani.',1,'Črka je predmet.'],['a + b = 10, zato je a + b + c = 15, ker je c = 5.',0,'Vrednost si je izmislil.'],['Koliko je 2n + 1, če je n = 4? Odgovor: 9.',3,'Vstavi dano vrednost.'],['2n + 1 = 9, torej n = 4.',4,'Išče eno določeno vrednost.'],['n + m = 7. »n je lahko 1, 2, 3 …«',5,'Več vrednosti, brez odnosa.'],['n + m = 7. »Če se n poveča za 1, se m zmanjša za 1.«',6,'Vidi soodvisnost.'],['4 + 2x = 6',2,'Sešteje le števili.'],['»x je večji od a, ker je zadnji v abecedi.«',0,'Črki pripiše vrednost po abecedi.'],['5m + 6r = 90, ker je kupil modra in rdeča pisala: »m so modra pisala«.',1,'m bi moral biti število pisal.'],['c + d = 10, c < d: »c je manjši od 5«.',5,'Opiše vse možnosti.'],['y = 3x: »y je vedno trikrat večji od x«.',6,'Odnos med količinama.']]},
{id:'hiele',t:'Van Hielova stopnja',s:'1., 2., 3. ali 4. stopnja?',ch:'ravninska',sk:['1. vizualna','2. opisna','3. relacijska','4. deduktivna'],p:[
['»To je trapez, ker je kot streha.«',0,'Presoja po videzu.'],['»Pravokotnik ima štiri prave kote, vzporedni stranici, enaki diagonali, dve simetrali …«',1,'Dolg seznam lastnosti.'],['»Dovolj je povedati: paralelogram z enim pravim kotom.«',2,'Išče zadostne lastnosti.'],['»Romb ni deltoid, ker ima vse stranice enake.«',1,'Ekskluzivna klasifikacija.'],['»Vsak kvadrat je tudi deltoid.«',2,'Inkluzivna klasifikacija.'],['Iz aksiomov izpelje, da sta definiciji romba ekvivalentni.',3,'Formalni dokaz.'],['»Diamant, ne kvadrat, ker je postrani.«',0,'Lega vpliva na prepoznavo.'],['»Izmerila sem pet paralelogramov, nasprotna kota sta vedno enaka.«',1,'Utemelji s primeri.'],['»Ker ima paralelogram par vzporednih stranic, je gotovo tudi trapez.«',2,'Logično sklepanje o odnosih.']]},
{id:'dokaz',t:'Vrsta dokaza',s:'Kako učenec utemelji trditev?',ch:'ravninska',sk:['Avtoriteta','Enaktivni','Vizualni','S primeri','Generični','Formalni'],p:[
['»Tako je rekel učitelj.«',0,'Sklicevanje na avtoriteto.'],['Kote trikotnika odtrga in jih položi skupaj.',1,'Fizično dejanje.'],['Izmeri kote desetih trikotnikov.',3,'Primeri nimajo verifikacijske vrednosti.'],['S palčkami 3, 4 in 9 cm poskuša sestaviti trikotnik.',1,'Fizično preizkuša trikotniško neenakost.'],['Slika kvadrata s stranico a + b, razdeljenega na dele.',2,'Slika kot prototip.'],['n + (n + 1) + (n + 2) = 3(n + 1)',5,'Deduktivno sklepanje s simboli.'],['»Šestkotnik iz enega oglišča razdelim na 4 trikotnike, pri vsakem večkotniku sta dva manj kot oglišč.«',4,'Primer pokaže splošno sklepanje.'],['»2 je praštevilo in ni liho, zato ne drži, da so vsa praštevila liha.«',3,'Protiprimer: ta je matematično veljaven.'],['»V učbeniku piše, da je p = πr².«',0,'Avtoriteta učbenika.'],['α in β preneseš ob vzporednico skozi C kot izmenična kota.',5,'Dokaz s konstrukcijo vzporednice.']]},
{id:'vidik',t:'Vidik ulomka',s:'Kateri od petih vidikov je v ozadju?',ch:'ulomki',sk:['Del celote','Kvocient','Operator','Merjenje','Razmerje'],p:[
['Pobarvaj {3/4} pravokotnika.',0,'Deli celote.'],['4 pice razdeli med 3 otroke.',1,'Deljenje 4 : 3.'],['Koliko je {2/5} od 30 €?',2,'Funkcija na količini.'],['Označi {7/4} na številski premici.',3,'Razdalja od 0.'],['V soku sta sirup in voda v razmerju {1/6}.',4,'Primerjava količin.'],['Poišči ulomek med {1/3} in {1/4}.',3,'Gostota racionalnih števil.'],['{3/4} števila je 12. Katero je število?',2,'Iščemo začetno stanje operatorja.'],['Od 12 žog jih je 5 rdečih. Kolikšen del?',0,'Celota je množica.'],['2 m vrvi razrežemo na 5 enakih kosov. Kako dolg je kos?',1,'2 : 5 = {2/5}.'],['Zemljevid v merilu 1 : 25 000.',4,'Skalarno razmerje.']]},
{id:'relacija',t:'Vrsta odvisnosti',s:'Premo, obratno, aditivno, konstanta ali nepovezano?',ch:'odvisnost',sk:['Premo sorazmerje','Obratno sorazmerje','Aditivna relacija','Konstanta','Ni povezave'],p:[
['Masa jabolk in cena',0,'Dvakrat več jabolk, dvakrat višja cena.'],['Število koscev in čas košnje istega travnika',1,'Dvakrat več koscev, pol časa.'],['Starost mame in hčere',2,'Razlika je stalna.'],['Število srajc na vrvi in čas sušenja',3,'Čas se ne spremeni.'],['Barva oči in barva las otroka',4,'Količini nista funkcijsko povezani.'],['Stranica kvadrata in njegov obseg',0,'o = 4a.'],['Hitrost in čas za isto pot',1,'Zmnožek je stalen.'],['Hodca z enako hitrostjo, eden ima 4 bloke prednosti',2,'Prednost ostane 4.'],['Število pevcev in dolžina pesmi',3,'Pesem traja enako.'],['Številka dresa in število doseženih golov',4,'Številka dresa je le oznaka.'],['Poraba elektrike in znesek za porabljeno energijo',0,'Pri stalni ceni enote.'],['Število otrok in število bonbonov na otroka iz iste vreče',1,'Vreča je konstanta.']]},
{id:'enacaj',t:'Vloga enačaja',s:'Operacionalna ali strukturna?',ch:'enacbe',sk:['Operacionalna','Strukturna'],p:[
['7 + 5 = __',0,'»Izračunaj.«'],['__ + 3 = 6 + 2',1,'Enakost dveh izrazov.'],['Na obeh straneh odštejem 3x.',1,'Ohranjam enakovrednost.'],['14 − 4 = 10, 10 : 2 = 5',0,'Razveljavljam operacije.'],['x → · 2 → + 4 → 14 in nazaj',0,'Diagram vodi do rezultata in nazaj.'],['Tehtnica ostane v ravnovesju, če z obeh strani vzamem 4.',1,'Enakovrednost strani.'],['3(x + 2) = 3x + 6 velja za vsak x.',1,'Izraza sta enakovredna.'],['»Za enačajem mora biti rezultat.«',0,'Enačaj kot ukaz.']]},
{id:'prostor',t:'Prostorska predstava',s:'Zaznava, orientacija, rotacija ali transformacija?',ch:'prostorska',sk:['Orientacija','Mentalna rotacija','Mentalna transformacija'],p:[
['Kako zgradbo iz kock vidi nekdo, ki stoji na drugi strani mize?',0,'Premakne se zorni kot.'],['Katera od štirih zavrtenih zgradb je enaka prvi?',1,'V mislih vrtimo celoten objekt.'],['Katera kocka nastane iz te mreže?',2,'Prepogibamo posamezne ploskve.'],['Papir prepognem in preluknjam. Kako je videti, ko ga razgrnem?',2,'Spreminja se del objekta.'],['Nariši tloris zgradbe, ki je pred teboj.',0,'Zamislimo si pogled od zgoraj.'],['Ali se ta košček Ubonga po zasuku prilega vrzeli?',1,'Vrtimo cel košček.']]}
];
if(typeof module!='undefined')module.exports={KVIZ,VRSTE};
