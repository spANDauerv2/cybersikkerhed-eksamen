# Bogen kap. 6 – IT-beredskab og forretningskontinuitet

Kilder: Bogen kap. 6, Modul 6 (Business Continuity og Disaster Recovery), SAMSIK-vejledningen (driftskontinuitet, backup og krisestyring), lærerens beredskabsmateriale.

@area: beredskab

### ber-001
type: single
level: 2
topic: Hvorfor beredskab?
Q: Ransomware rammer fredag eftermiddag, mens IT-chefen sidder i et fly. Hvad går de første værdifulde timer typisk med, hvis der ikke er et beredskab?
- [x] At finde folk, aftale hvordan man kommunikerer, og hvor man mødes
- [ ] At forhandle med hackerne om størrelsen på løsesummen for data
- [ ] At købe ny hardware, så alle systemer kan installeres forfra med det samme
- [ ] At skrive en pressemeddelelse om, at angrebet allerede er håndteret
E: Uden plan går tiden med lavpraktiske ting – hvem er i beredskabsteamet, hvordan får vi fat i hinanden, hvis mail og chat er nede, og hvor mødes vi? Først derefter kan genopretningen begynde.

### ber-002
scope: book
ref: K6
type: single
level: 1
topic: Hvorfor beredskab?
Q: Hvilket billede bruger bogen om et godt beredskab?
- [x] Et køleskab – man påskønner det først, når det bryder sammen
- [ ] En brandbil – den holder klar døgnet rundt, men bruges sjældent
- [ ] En livline – den holder, når man selv har bundet den
- [ ] En paraply – den beskytter mod de mindste regnskyl
E: Christian Ehlers Mikkelsen: "Et godt beredskab er ligesom at have et køleskab. Du påskønner det ikke i hverdagen, men når det bryder sammen, så finder du ud af, hvor vigtigt det var." For organisationer kan et længerevarende nedbrud betyde konkurs.

### ber-003
type: multi
level: 2
topic: Forretningskontinuitet
Q: Hvilke af følgende er eksempler på forretningskontinuitet (business continuity)? (Vælg alle rigtige)
- [x] Kunderne betaler kontant, når kortbetalingen er nede
- [x] En forlystelsespark tæller gæster med en klikker
- [x] Der indsættes togbusser, når skinnerne er spærret
- [ ] Butikken lukker, indtil kortterminalen er repareret
- [ ] Parken stopper med at registrere antallet af gæster
E: Forretningskontinuitet betyder, at kerneprocessen fortsætter – ofte manuelt eller på en alternativ måde – selvom den normale (IT-)understøttelse er brudt ned.

### ber-004
type: single
level: 1
topic: Forretningskontinuitet
scope: book
ref: K6
Q: Hvilken ISO-standard handler om beredskabsstyring og forretningskontinuitet?
- [x] ISO 22301:2019
- [ ] ISO 27005:2022
- [ ] ISO 9001:2015
- [ ] ISO 31000:2018
E: Bogen bygger på ISO 22301:2019 om ledelsessystemer for forretningskontinuitet. ISO 27001 indeholder også krav (fx Annex A 5.30), men 22301 giver mere vejledning.

### ber-005
type: single
level: 2
topic: Forretningskontinuitet
Q: Hvad er fundamentet for et effektivt IT-beredskab?
- [x] Kendskab til de kritiske forretningsprocesser og en risikovurdering
- [ ] En ekstern konsulent, der har skrevet planer for mange virksomheder
- [ ] Et stort lager af reservehardware og ekstra servere på kontoret
- [ ] En cyberforsikring, der dækker alle omkostninger ved nedbrud
E: Beredskabet bygger videre på kapitel 2 (mål, kritiske processer, digital og IT-understøttelse) og kapitel 4 (risikovurdering). Uden den viden ved man ikke, hvad der skal genoprettes først.

### ber-006
type: single
level: 2
topic: Forretningskontinuitet
Q: Hvordan bør IT-beredskabet placeres i forhold til organisationens samlede beredskab?
- [x] Som en del af det overordnede beredskab, der skal hænge sammen med resten
- [ ] Som en selvstændig IT-opgave, der bør holdes adskilt fra resten af beredskabet
- [ ] Som det eneste beredskab, en moderne og digital organisation har brug for
- [ ] Som et beredskab, der kun aktiveres ved fysiske katastrofer som brand
E: IT-beredskabet (data, systemer, infrastruktur) er en del af det samlede beredskab (business continuity management), der også omfatter bygninger, forretningsprocesser og leverandører. Det må ikke udvikles i en silo.

### ber-007
scope: book
ref: K6
type: match
level: 2
topic: Beredskabsdokumenter
Q: Par beredskabsdokumenterne fra bogens figur med deres indhold.
- BIA (Business Impact Analysis) => Konsekvensvurdering, der er en forudsætning for prioriteringen
- IT-beredskabspolitik => De overordnede rammer for organisationens IT-beredskab
- IT-beredskabsplan (IT-BCP) => Den detaljerede, operationelle udmøntning af politikken
- DRP (Disaster Recovery Plan) => Genetableringsplan pr. forretningsområde eller funktion
- TRP (Technical Recovery Plan) => Teknisk genetableringsplan pr. system
E: BIA'en ligger til grund for det hele. Politikken sætter rammerne, IT-beredskabsplanen gør det operationelt, og DRP/TRP beskriver genetableringen på henholdsvis områdeniveau og systemniveau.

### ber-008
scope: book
ref: K6
type: single
level: 2
topic: Beredskabsdokumenter
Q: Hvad er forskellen på en DRP og en TRP i bogens figur?
- [x] DRP gælder et forretningsområde, TRP et bestemt system
- [ ] DRP er politikken, mens TRP er den overordnede strategi
- [ ] DRP bruges ved brand, mens TRP bruges ved cyberangreb
- [ ] DRP udarbejdes af IT, mens TRP udarbejdes af forretningen
E: Der laves en DR-plan pr. forretningsområde/funktionsniveau og en TR-plan pr. system med fokus på genetablering af netop det system.

### ber-009
scope: book
ref: K6
type: single
level: 2
topic: Beredskabsdokumenter
Q: Hvad er ifølge Dion Rønne-Rasmussen i bogen det vigtigste ved beredskabsplaner?
- [x] Mellemregningerne – planlægningen, hvor man opdager huller
- [ ] At planerne er så tykke og detaljerede som overhovedet muligt
- [ ] At planerne er skrevet af en ekstern, certificeret specialist
- [ ] At planerne bliver godkendt af alle afdelingsledere hvert år
E: "Det er ikke planerne, der er det vigtige. Men det er alle mellemregningerne i vejen til at skrive planerne – altså planlægningen." Undervejs opdager man huller, der skal lukkes.

### ber-010
scope: book
ref: K6
type: sort
level: 1
topic: Plan-do-check-act
Q: Sortér bogens faser i arbejdet med IT-beredskab (plan-do-check-act).
1. Plan – forberedelse og business impact analysis
2. Do – implementering af IT-beredskabsplanen
3. Check – test og træning af beredskabet
4. Act – evaluering og forbedring
E: ISO 27001 Annex A 5.30 siger, at forretningskontinuiteten skal planlægges, implementeres, verificeres og gennemgås samt evalueres. Efter "Act" starter cyklussen forfra.

### ber-011
type: multi
level: 2
topic: Plan
Q: Hvilke spørgsmål skal man have svar på, når et IT-beredskab planlægges? (Vælg alle rigtige)
- [x] Hvilke områder er særligt vigtige for at opretholde en acceptabel drift?
- [x] Hvordan prioriterer vi vores ressourcer i en krisesituation?
- [x] Hvordan, til hvem og hvornår kommunikerer vi i en krise?
- [ ] Hvilken leverandør kan levere den billigste reservehardware?
- [ ] Hvem skal have skylden, hvis beredskabet ikke virker?
E: Bogen nævner bl.a. vigtige områder, ønsker til nøddrift, strukturen (roller og ansvar), prioritering af ressourcer og kommunikation. Det hviler på ledelsen at træffe beslutning om prioriteterne.

### ber-012
scope: book
ref: K6
type: multi
level: 2
topic: Plan
Q: Hvilke forudsætninger for et godt samarbejde om beredskab viser bogens figur? (Vælg alle rigtige)
- [x] Topledelsens opbakning
- [x] Topledelsens involvering
- [x] Et tværfagligt projektteam
- [x] Klar kommunikation
- [ ] Et stort konsulentbudget
- [ ] En ISO 22301-certificering
E: Samarbejde er nøgleordet for et effektivt beredskabsarbejde. Uden ledelsens forståelse for konsekvenserne kan den ikke træffe de rigtige beslutninger om prioriteterne.

### ber-013
type: single
level: 1
topic: Business impact analysis
Q: Hvad er formålet med en business impact analysis (BIA)?
- [x] At overskue konsekvenserne af en krise, så indsatsen kan prioriteres
- [ ] At beregne, hvor meget en cyberforsikring skal koste for at dække alle tab
- [ ] At vurdere sandsynligheden for, at hvert IT-system bliver angrebet i år
- [ ] At afgøre, hvilke medarbejdere der skal have adgang til hvilke systemer
E: BIA'en kortlægger konsekvenserne af nedetid, datatab og tab af kritiske processer, så man kan prioritere genopretningen – "alfa og omega i en krisesituation".

### ber-014
scope: book
ref: K6
type: single
level: 1
topic: Business impact analysis
Q: Hvad kaldes en BIA nogle steder i den offentlige sektor ifølge bogen?
- [x] ROS – risiko- og sårbarhedsanalyse
- [ ] DPIA – konsekvensanalyse for persondata
- [ ] SoA – erklæring om anvendelighed
- [ ] RACI – ansvarsmatrix for opgaver
E: Bogen har ikke fundet en god dansk oversættelse, men har set betegnelsen ROS (risiko- og sårbarhedsanalyse) brugt i offentlige organisationer.

### ber-015
type: multi
level: 2
topic: Business impact analysis
Q: Hvilke input er nødvendige, før man kan gennemføre en BIA? (Vælg alle rigtige)
- [x] Overblik over forretningsområder og processer
- [x] Overblik over IT-systemer og infrastruktur
- [x] Organisationens risikoappetit og vurdering af kritikalitet
- [ ] En færdig og testet genetableringsplan for hvert system
- [ ] En liste over alle hændelser hos konkurrenterne
E: BIA'en bygger på forretningsområder, processer og deres digitale understøttelse, IT-systemer, infrastruktur og risikoappetit. Genetableringsplanerne er noget, man laver bagefter.

### ber-016
type: single
level: 3
topic: Business impact analysis
Q: En organisation spørger kun IT-afdelingen, hvilke systemer der er kritiske, når den laver sin BIA. Hvad er risikoen?
- [x] Fokus havner på fx økonomi- og HR-systemer, der ikke er kritiske
- [ ] IT-afdelingen glemmer at nævne de tværgående systemer som AD og adgangskontrol
- [ ] BIA'en bliver for kort, fordi IT-afdelingen kun kender få af systemerne
- [ ] Forretningen mister tilliden til IT-afdelingen og nægter at deltage
E: Spørger man kun de IT-kyndige, kan fokus lægges det forkerte sted. Spørger man omvendt kun forretningen, risikerer man at overse tværgående infrastruktur som AD eller adgang til bygninger.

### ber-017
type: single
level: 3
topic: Business impact analysis
Q: Hvad kan man let komme til at overse, hvis man kun spørger forretningsafdelingerne om deres kritiske systemer?
- [x] Tværgående infrastruktur som AD og adgang til bygningerne
- [ ] Afdelingernes egne kernesystemer og vigtigste opgaver
- [ ] De manuelle arbejdsgange, afdelingerne bruger i dag
- [ ] Hvilke medarbejdere der arbejder i de enkelte afdelinger
E: Afdelingerne udpeger hurtigt deres kernesystemer, men tager ofte den fælles infrastruktur for givet – fx Active Directory (login) eller adgangskontrol til bygningerne.

### ber-018
scope: book
ref: K6
type: single
level: 3
topic: Business impact analysis
Q: Et pensionsselskab kan ikke beregne den korrekte pension, fordi systemet er nede. Hvad er bogens eksempel på en forretningsnødplan?
- [x] At udbetale samme beløb som sidste måned og rette senere
- [ ] At udskyde udbetalingerne, indtil systemet er helt genoprettet
- [ ] At bede kunderne om selv at beregne deres pension manuelt
- [ ] At udbetale et fast standardbeløb til hver pensionist
E: Beregning og udbetaling er to forskellige processer. Ved at udbetale sidste måneds beløb står ingen uden livsvigtig indkomst, og fejl kan rettes bagefter.

### ber-019
scope: book
ref: K6
type: sort
level: 2
topic: Business impact analysis
Q: Sortér de seks trin i bogens business impact analysis.
1. Fastslå en kritikalitetsvurdering
2. Rangér kritikaliteten
3. Beslut maksimal acceptabel nedetid
4. Etablér mål for genopretningen
5. Skab overblik og prioritér ressourcefordelingen
6. Forstå afhængighederne
E: Man vurderer og rangerer processernes kritikalitet, beslutter MTD, sætter mål for genopretning (RTO og RPO), prioriterer ressourcerne og kortlægger til sidst afhængighederne.

### ber-020
type: single
level: 2
topic: Business impact analysis
Q: På hvilket niveau laves kritikalitetsvurderingen i en BIA?
- [x] På forretningsniveau – ikke på systemniveau
- [ ] På systemniveau – ikke på forretningsniveau
- [ ] På medarbejderniveau – én pr. medarbejder
- [ ] På leverandørniveau – én pr. leverandør
E: I BIA'en vurderes, hvor sårbar organisationen er, hvis en forretningsproces kompromitteres. Risikovurderingen i kapitel 4 laves derimod på de enkelte IT-systemer.

### ber-021
type: match
level: 1
topic: Mål for genopretning
Q: Par beredskabsbegreberne med deres betydning.
- MTD (Maximum Tolerable Downtime) => Hvor længe en proces kan være nede, før organisationen tager varig skade
- RTO (Recovery Time Objective) => Hvor hurtigt en proces skal være oppe at køre igen
- RPO (Recovery Point Objective) => Hvor meget data organisationen kan tåle at miste
E: MTD kaldes også MTO (Maximum Tolerable Outage) eller MTPD (Maximum Tolerable Period of Disruption). RTO og RPO er målene for genopretningen.

### ber-022
type: single
level: 1
topic: Mål for genopretning
Q: Hvad beskriver RTO (Recovery Time Objective)?
- [x] Hvor hurtigt en proces eller et system skal være genoprettet
- [ ] Hvor meget data der maksimalt må gå tabt ved en hændelse
- [ ] Hvor længe backupdata skal opbevares efter en hændelse
- [ ] Hvor mange ressourcer der skal til for at genoprette driften
E: RTO er den maksimale tid, et område eller en proces må være nede i en krise, før det skal være oppe igen. Mængden af tabte data er RPO.

### ber-023
type: single
level: 1
topic: Mål for genopretning
Q: Hvad beskriver RPO (Recovery Point Objective)?
- [x] Hvor meget data – målt i tid – organisationen kan tåle at miste
- [ ] Hvor hurtigt et system skal være oppe at køre igen efter et nedbrud
- [ ] Hvor længe organisationen kan overleve uden en bestemt proces
- [ ] Hvor mange medarbejdere der skal være i beredskabsteamet
E: RPO handler om data: hvor langt tilbage er den seneste brugbare backup? Tager man backup én gang om ugen, kan man risikere at miste en hel uges data.

### ber-024
type: single
level: 3
topic: Mål for genopretning
Q: Der tages backup af ordresystemet én gang om ugen søndag nat. Systemet bliver ramt lørdag aften. Hvad er det værste datatab, man kan risikere?
- [x] Næsten en hel uges data
- [ ] Data fra den seneste time
- [ ] Data fra det seneste døgn
- [ ] Der går ingen data tabt
E: Sker hændelsen lige inden næste backup, mister man alt siden sidste backup – næsten en uge. Er det for meget i forhold til RPO, må man tage backup oftere, fx hvert døgn.

### ber-025
type: single
level: 3
topic: Mål for genopretning
Q: En proces har en RPO på 15 minutter. Hvad betyder det for backupstrategien?
- [x] Der skal tages backup mindst hvert 15. minut, fx automatisk
- [ ] Der skal tages backup én gang om dagen, når kontoret lukker
- [ ] Systemet skal kunne genstartes på højst 15 minutter
- [ ] Backuppen skal opbevares i mindst 15 dage efter hændelsen
E: RPO angiver det acceptable datatab. Med 15 minutter skal data sikres mindst så ofte. At systemet skal være oppe inden for en tidsramme, er RTO.

### ber-026
scope: book
ref: K6
type: single
level: 2
topic: Mål for genopretning
Q: Hvad er forskellen på RTO 1 og RTO 2 i bogens figur?
- [x] RTO 1 er et minimumsniveau (evt. manuelt), RTO 2 fuld drift
- [ ] RTO 1 gælder IT-systemer – RTO 2 gælder bygninger og fysiske lokaler
- [ ] RTO 1 er det acceptable datatab – RTO 2 er den acceptable nedetid
- [ ] RTO 1 fastsættes af IT – RTO 2 fastsættes af den eksterne revisor
E: "At være oppe at køre igen" kan gradbøjes: først genskabes et minimum (RTO 1, sågar manuelt), derefter fuld drift på samme niveau som før katastrofen (RTO 2).

### ber-027
type: single
level: 3
topic: Mål for genopretning
Q: For en onlineboghandel kan MTD være 72 timer. Hvorfor?
- [x] Efter nogle dage går kunderne permanent til en konkurrerende webshop
- [ ] Efter 72 timer skal hændelsen anmeldes til Datatilsynet som brud
- [ ] Efter 72 timer udløber cyberforsikringens dækning af tabet
- [ ] Efter 72 timer bliver backuppen af bestillingerne automatisk slettet
E: Kunderne venter måske et par dage, men næppe uger – så går de til konkurrenten. MTD er den tid, der går, før organisationen lider permanent skade.

### ber-028
type: multi
level: 2
topic: Mål for genopretning
Q: Hvilke forhold kan gøre, at et nedbrud skader en organisation varigt, når MTD skal fastsættes? (Vælg alle rigtige)
- [x] Betydningen for den offentlige orden
- [x] Tab af markedsandele
- [x] Tab af menneskeliv
- [x] Tab af aktieværdi
- [ ] Kort ventetid
- [ ] Kortvarigt færre besøg
E: Bogen nævner offentlig orden, markedsandele, menneskeliv og aktieværdi. Der bør være en tæt sammenhæng mellem MTD og organisationens risikotolerance.

### ber-029
type: single
level: 2
topic: Ressourcer og afhængigheder
Q: Hvordan bør knappe ressourcer prioriteres i en krise?
- [x] Efter en aftale, der er truffet på forhånd med BIA'en som rettesnor
- [ ] Efter hvem der råber højest eller har flest stjerner på skulderen
- [ ] Efter hvilken afdeling der først henvender sig til IT-afdelingen
- [ ] Efter hvilke systemer der var dyrest at købe oprindeligt
E: Prioriteringen gøres bedst, før der er ild i serverrummet. BIA'en bruges som rettesnor for, hvilke forretningsområder der prioriteres først.

### ber-030
type: multi
level: 2
topic: Ressourcer og afhængigheder
Q: Hvilke typer ressourcer skal med, når ressourcefordelingen i en krise prioriteres? (Vælg alle rigtige)
- [x] IT-systemer og applikationer
- [x] Leverandører og samarbejdspartnere
- [x] Nøglepersonel
- [x] Udstyr, fx maskiner og telefoner
- [ ] Kantinens frokostordning
- [ ] Firmabilernes vinterdæk
E: Bogen nævner IT-systemer, leverandører og samarbejdspartnere, nøglepersonel med forretningsmæssig og teknisk forståelse samt udstyr.

### ber-031
type: single
level: 2
topic: Ressourcer og afhængigheder
Q: Hvorfor er det vigtigt at kortlægge afhængigheder i en BIA?
- [x] For at sikre den rette prioritering af processer og systemer
- [ ] For at reducere antallet af leverandører, virksomheden bruger
- [ ] For at slippe for at teste beredskabsplanerne bagefter
- [ ] For at gøre dokumentationen kortere og lettere at læse
E: En prioriteret proces fungerer kun, hvis det, den afhænger af – data fra andre systemer, AD, nøglepersoner, bygninger – også genoprettes. Ellers prioriterer man forkert.

### ber-032
type: multi
level: 2
topic: Ressourcer og afhængigheder
Q: Hvad indebærer en analyse af afhængigheder i en BIA? (Vælg alle rigtige)
- [x] Infrastrukturkomponenter som AD, som processen ikke kan fungere uden
- [x] Ferie- og fraværsplaner for nøglepersoner
- [x] Alternative bygninger, hvis de fysiske lokationer er ramt
- [ ] Antallet af licenser, der er købt til kontorprogrammer
- [ ] Hvilke medarbejdere der har den længste anciennitet
E: Afhængigheder omfatter input fra andre processer og systemer, infrastruktur som AD, roller, ressourcer, kompetencer, ferie- og fraværsplaner, alternativ drift og alternative bygninger.

### ber-033
scope: book
ref: K6
type: single
level: 2
topic: Output af BIA
Q: Hvad vælger mange organisationer ifølge bogen at samle resultatet af BIA'en i?
- [x] En IT-beredskabsstrategi, som ledelsen skal godkende
- [ ] En risikomatrix, som systemejerne opdaterer månedligt
- [ ] En SoA, som revisoren gennemgår ved næste audit
- [ ] En databehandleraftale med hver leverandør
E: IT-beredskabsstrategien beskriver mål, procedurer, kommunikationsplaner, test, ressourcer, træning og roller. Den udfoldes derefter i en mere detaljeret IT-beredskabsplan.

### ber-034
type: single
level: 2
topic: Do
Q: Hvad skal tydeligt fremgå af IT-beredskabsplanen?
- [x] Hvornår en krise er så omfattende, at planen skal iværksættes
- [ ] Hvilke leverandører der har leveret systemerne og til hvilken pris
- [ ] Hvordan virksomhedens forretningsstrategi ser ud de næste fem år
- [ ] Hvilke medarbejdere der har fået en advarsel for brud på reglerne
E: IT-beredskabsplanen er operationel: kriterier for aktivering, hvem der er i beredskabsteamet, procedurer og kommunikationsplaner samt hvordan der føres log over handlinger.

### ber-035
type: single
level: 2
topic: Do
Q: Hvorfor bør beredskabsplanen være printet ud eller lettilgængelig?
- [x] Planen kan være utilgængelig, hvis systemerne er nede
- [ ] Printede planer er lettere at opdatere end planer, der ligger elektronisk
- [ ] Lovgivningen kræver, at beredskabsplaner opbevares i papirform
- [ ] Revisoren kan kun godkende en plan, der er underskrevet på papir
E: Ligger planen kun som Word-dokument i SharePoint, og man ikke har adgang til computerne, hjælper den ikke. Planen skal kunne findes, når IT-systemerne er nede.

### ber-036
scope: book
ref: K6
type: single
level: 2
topic: Do
Q: Hvad er en "mini-beredskabsplan" ifølge bogen?
- [x] En pixi-udgave i lommeformat med aktivering, ledelse og kontakter
- [ ] En forkortet plan, der dækker de mindste og mindst alvorlige hændelser
- [ ] En plan for små virksomheder med under ti ansatte uden IT-afdeling
- [ ] En plan, der gælder for den første time af en hændelse
E: Mini-planen er printet på holdbart papir og passer i lommen. Den sparer værdifuld tid i de første timer, fordi alle ved, hvem der er i beredskabsteamet, og hvordan man får fat i hinanden – også hvis arbejdstelefonerne er nede.

### ber-037
scope: book
ref: K6
type: single
level: 2
topic: Do
Q: Hvad er ifølge Tine Tuxen Løvstrand ofte den største udfordring i en krise?
- [x] Kommunikationen – internt og med omverdenen
- [ ] Teknikken – fordi systemerne er for gamle til at genoprette
- [ ] Økonomien – fordi beredskab er for dyrt for de fleste
- [ ] Juraen – fordi hændelser skal godkendes af en advokat
E: "Den største udfordring er faktisk ofte kommunikation. Hvordan overleverer vi informationer mellem afdelinger, mellem samarbejdspartnere, og måske endda offentligheden?"

### ber-038
scope: book
ref: K6
type: single
level: 2
topic: Do
Q: Hvordan ser Tine Tuxen Løvstrand på beredskab ifølge bogen?
- [x] Som en organisatorisk opgave, der skal holdes simpel
- [ ] Som en teknisk opgave, der bedst løses af IT-afdelingen alene
- [ ] Som et juridisk krav, der skal formuleres af en advokat
- [ ] Som en engangsøvelse, der laves, når organisationen etableres
E: Beredskabet skal være simpelt, operationelt og tilpasset organisationen. Baggrundstekst hører hjemme i bilag, og der skal være fokus på træning – fx mikrotræning i frokostpausen.

### ber-039
scope: book
ref: K6
type: sort
level: 2
topic: Check
Q: Sortér bogens tre måder at teste IT-beredskabet på – fra den letteste til den mest omfattende.
1. Skrivebordsøvelsen – man taler planen igennem i et mødelokale
2. Beredskabsspillet – scenarier med uventede hændelser og byttede roller
3. Den omfattende øvelse – man afprøver, hvad man gør, når en kronjuvel er utilgængelig
E: Skrivebordsøvelsen kan gøres på ca. to timer. Spillet kræver mere forberedelse og en facilitator, og den omfattende øvelse kræver grundig forberedelse, så forretningen ikke forstyrres unødigt.

### ber-040
type: single
level: 2
topic: Check
Q: Hvad er det bedste råd om træning af beredskabet, hvis tid og ressourcer er knappe?
- [x] Lidt er bedre end ingenting
- [ ] Vent på råd til den store øvelse
- [ ] Spring træningen over i år
- [ ] Lad leverandøren teste planen
E: Træning giver beredskabet sin værdi – medarbejdere skiftes ud, og viden går tabt. Selv en kort gennemgang sikrer, at man ved, planen findes, og hvem der er involveret.

### ber-041
scope: book
ref: K6
type: single
level: 2
topic: Check
Q: Hvad kendetegner "beredskabsspillet" i bogen?
- [x] En facilitator indfører uventede hændelser, og deltagerne bytter roller
- [ ] Deltagerne læser planen højt for hinanden og skriver spørgsmål ned undervejs
- [ ] Et kritisk system slukkes i virkeligheden, og manuelle processer afprøves
- [ ] En ekstern revisor vurderer planen og giver den en karakter fra 1 til 5
E: Spillet skaber en legende stemning, hvor deltagerne løser relevante scenarier sammen. Ved at bytte roller udfordres forståelsen af de forskellige rollers ansvar.

### ber-042
type: single
level: 2
topic: Act
Q: Hvad skal der ske efter en beredskabsøvelse eller en rigtig hændelse?
- [x] Erfaringerne indarbejdes i en ny version af planen
- [ ] Planen arkiveres, fordi den nu har bevist, at den virker
- [ ] De ansvarlige for fejlene skal findes og have en advarsel
- [ ] Beredskabsteamet opløses, indtil næste hændelse opstår
E: "Act" handler om evaluering og forbedring. Bogen har endnu ikke set en øvelse, der ikke viste forbedringspotentiale – men det tager ofte for lang tid at indarbejde læringen.

### ber-043
scope: book
ref: K6
type: single
level: 3
topic: Cases
Q: Et mineselskab på Madagaskar blev ramt af et alvorligt cyberangreb. Hvad gjorde konsulenterne ifølge bogen først for at begrænse skaden?
- [x] Slukkede for adgangen til internettet
- [ ] Betalte løsesummen til angriberne
- [ ] Genstartede alle systemer på én gang
- [ ] Flyttede produktionen til et andet land
E: De afbrød internettet for at begrænse skaden og få ro til at genetablere, genoprettede derefter de centrale systemer i prioriteret rækkefølge, og minearbejderne gik over til manuel registrering.

### ber-044
scope: book
ref: K6
type: single
level: 3
topic: Cases
Q: Hvad viser bogens eksempel med mineselskabet på Madagaskar?
- [x] At kerneopgaven kan genoptages, selv før alle systemer er tilbage
- [ ] At alle IT-systemer skal være fuldt genoprettet, før produktionen kan genoptages
- [ ] At støtteprocesser som HR og finans altid skal genoprettes før produktionen
- [ ] At det er billigere at betale løsesummen end at genoprette systemerne selv
E: Produktionen af råstoffer kørte igen med manuelle processer, mens støtteprocesser som finans og HR måtte vente. Som en krølle på halen blev produktionen 10 % mere effektiv i perioden.

### ber-045
type: single
level: 3
topic: Cases
Q: En offentlig myndighed er ramt af et phishing-angreb, og pressen ringer rundt til tilfældige medarbejdere om "det store datalæk". Hvad bør beredskabsplanen have sikret?
- [x] At kun udpegede personer udtaler sig efter en fastlagt kommunikationsplan
- [ ] At alle medarbejdere selv svarer pressen så hurtigt og ærligt som muligt
- [ ] At myndigheden ikke kommenterer noget, før hændelsen er helt afsluttet
- [ ] At IT-afdelingen giver pressen adgang til de relevante logfiler
E: En krise kræver tydelig og koordineret kommunikation – internt og til presse og interessenter. Kommunikationsplanen fastlægger, hvem der taler med pressen, så budskaberne er klare og korrekte.

### ber-046
type: match
level: 2
topic: Planer
Q: Par planerne med deres primære formål.
- BCP (Business Continuity Plan) => Opretholde forretningens kritiske funktioner trods nedbrud
- DRP (Disaster Recovery Plan) => Genetablere IT og data efter en alvorlig hændelse
- IRP (Incident Response Plan) => Koordineret håndtering af en sikkerhedshændelse
- CMP (Crisis Management Plan) => Ledelsens koordinering og kommunikation i en krise
E: Planerne supplerer hinanden: IRP håndterer selve hændelsen, CMP styrer ledelse og kommunikation, BCP holder forretningen kørende, og DRP genopretter IT.

### ber-047
type: single
level: 3
topic: Planer
Q: En hændelse rammer virksomheden. Hvordan hænger planerne typisk sammen?
- [x] IRP håndterer hændelsen, DRP genetablerer IT, og BCP holder driften i gang
- [ ] Der aktiveres én plan ad gangen, og DRP har forrang for de andre
- [ ] BCP aktiveres først, når DRP og IRP er afsluttet og systemerne kører
- [ ] IRP bruges ved brand og oversvømmelse, mens DRP bruges ved alvorlige cyberangreb
E: Planerne bruges samtidig til hver sit formål: IRP til hændelseshåndtering, DRP til teknisk genetablering og BCP til at holde forretningen kørende – ofte med CMP til ledelsens kommunikation.

### ber-049
type: single
level: 3
topic: Genopretningsstrategier
Q: En virksomhed skal kunne genoprette et system på under 30 minutter. Hvad kræver det typisk?
- [x] Et hot site med løbende synkronisering og automatisk failover
- [ ] Et cold site, hvor udstyret først skal købes og sættes op efter hændelsen
- [ ] En ugentlig backup, der gendannes, når en tekniker har tid til det
- [ ] En aftale med leverandøren om levering af ny hardware inden for en uge
E: En meget kort RTO kræver redundans: et hot site eller failover med løbende synkroniserede data. Et cold site og ugentlig backup giver genopretning i dage, ikke minutter.

### ber-050
type: single
level: 2
topic: Backup
Q: Hvad betyder 3-2-1-reglen for backup?
- [x] Tre kopier af data, på to forskellige medier, hvoraf én opbevares et andet sted
- [ ] Tre daglige backups, to ugentlige tests og én årlig gennemgang af planen
- [ ] Backup hver tredje time, gendannelse inden for to timer og én ansvarlig
- [ ] Tre leverandører, to datacentre og én fælles cloudtjeneste til alle data
E: 3-2-1-reglen sikrer, at én hændelse (fx brand eller ransomware) ikke kan ødelægge alle kopier. SAMSIK-vejledningen anbefaler tilsvarende backup uden for systemets netværk (fx air-gapped) og på afstand.

### ber-051
type: single
level: 2
topic: Backup
Q: Hvorfor skal backup testes regelmæssigt?
- [x] For at sikre, at data er fuldstændige, korrekte og faktisk kan gendannes
- [ ] For at overholde GDPR's krav om, at persondata slettes efter en periode
- [ ] For at kunne dokumentere over for leverandøren, at licensen er betalt
- [ ] For at sikre, at backuppen ligger på samme server som de oprindelige data
E: En backup, der ikke kan gendannes, er værdiløs. Derfor skal integriteten og muligheden for gendannelse testes – og resultatet dokumenteres og godkendes af ledelsen.

### ber-052
type: single
level: 2
topic: Krav i NIS2-loven
Q: Hvad omfatter NIS2-lovens krav om driftskontinuitet?
- [x] Backupstyring, reetablering efter en katastrofe og krisestyring
- [ ] Certificering af beredskabet og en årlig ekstern revision
- [ ] Et krav om, at alle systemer skal have mindst to datacentre
- [ ] Et forbud mod at bruge cloudtjenester til kritiske systemer
E: NIS2-loven kræver driftskontinuitet, herunder backupstyring, reetablering efter en katastrofe og krisestyring. Enheden skal også vurdere behovet for redundans og nødstrøm. Der er intet krav om certificering.

### ber-053
type: single
level: 2
topic: Krav i NIS2-loven
Q: Hvad er redundans?
- [x] Ekstra eller alternative systemer og ressourcer, der kan træde til ved svigt
- [ ] Gamle systemer, der ikke længere er i brug, men stadig står i serverrummet
- [ ] Overflødige data, der bør slettes for at overholde dataminimering
- [ ] Gentagne angreb fra den samme trusselsaktør mod de samme systemer
E: Redundans kan fx være spejlede servere, ekstra kommunikationskanaler, alternativ strømforsyning, alternative føringsveje eller ekstra komponenter på lager.

### ber-054
type: single
level: 2
topic: Hvorfor beredskab?
Q: Hvorfor bør virksomheder undersøge deres underleverandørers beredskab?
- [x] Fordi virksomheden er afhængig af deres systemer og tjenester
- [ ] Fordi virksomheden kan kopiere leverandørernes planer og spare tid
- [ ] Fordi det reducerer virksomhedens egne omkostninger til beredskab
- [ ] Fordi leverandørerne ellers ikke må levere til offentlige kunder
E: Rammes en kritisk leverandør, rammes kunden også. Leverandørernes beredskab er derfor en del af virksomhedens egen forretningskontinuitet – og bør indgå i kontrakter og øvelser.

### ber-055
type: sort
level: 2
topic: BIA
Q: Sortér trinene i en business impact analysis (BIA).
1. Identificér forretningsprocesserne
2. Vurdér konsekvensen af nedbrud over tid
3. Fastsæt den maksimale acceptable nedetid (MTD)
4. Fastsæt mål for genopretningen (RTO og RPO)
5. Vælg strategier, og prioritér ressourcerne
E: En BIA starter med processerne og deres konsekvenser over tid. Herfra fastsættes MTD, og RTO/RPO må aldrig overstige det, forretningen kan tåle. Til sidst vælges genopretningsstrategier og prioriteringer.

### ber-056
type: sort
level: 3
topic: Genopretning
Q: Efter et alvorligt angreb skal IT-miljøet genetableres. Sortér trinene i en typisk rækkefølge.
1. Inddæm angrebet, og isolér de ramte systemer
2. Genetablér grundlæggende infrastruktur som netværk og AD
3. Gendan de mest kritiske forretningssystemer fra backup
4. Gendan de øvrige systemer
5. Evaluér hændelsen, og opdatér planerne
E: Angrebet skal stoppes først, ellers bliver de gendannede systemer ramt igen. Infrastruktur som netværk og AD skal virke, før forretningssystemerne kan komme op, og de kritiske systemer prioriteres efter en BIA. Erfaringerne bruges til at forbedre planerne.

// ---------- Modul 14: beredskabsplaner (tilføjet december 2026) ----------

### ber-057
type: multi
level: 2
topic: Beredskabsplaner
Q: Hvorfor er beredskabsplaner vigtige? (Vælg alle rigtige)
- [x] De sikrer, at kritiske funktioner kan opretholdes
- [x] De reducerer skader og omkostninger ved en hændelse
- [x] De hjælper med at opfylde krav i fx NIS2 og GDPR
- [ ] De gør det unødvendigt at tage backup af data
- [ ] De forhindrer, at hændelser overhovedet kan ske
E: En beredskabsplan sikrer forretningskontinuitet, reducerer skader og nedetid, opfylder lovkrav og styrker modstandskraften. Uden en plan bliver reaktionen ofte kaotisk – men planen forhindrer ikke selve hændelsen.

### ber-058
type: single
level: 2
topic: Planer
Q: Hvilken plan er rettet mod den tekniske gendannelse af systemer og data efter en alvorlig hændelse?
- [x] Disaster Recovery Plan (DRP)
- [ ] Business Continuity Plan (BCP)
- [ ] Crisis Management Plan (CMP)
- [ ] Incident Response Plan (IRP)
E: DRP er den tekniske gendannelse. BCP sikrer forretningsdriften, mens systemerne er nede, IRP håndterer selve hændelsen, og CMP er ledelsens styring, koordinering og kommunikation.

### ber-059
type: single
level: 3
topic: Planer
Q: Ordresystemet er nede, og medarbejderne tager imod ordrer på papir, så kunderne stadig kan handle. Hvilken plan beskriver det?
- [x] Business Continuity Plan (BCP)
- [ ] Disaster Recovery Plan (DRP)
- [ ] Incident Response Plan (IRP)
- [ ] Crisis Management Plan (CMP)
E: BCP sikrer, at forretningen kan fortsætte på trods af, at systemerne er nede – fx med manuelle nødprocedurer. Genetableringen af selve ordresystemet hører til DRP.

### ber-060
type: multi
level: 2
topic: Fundamentet for planer
Q: Hvad skal være på plads som fundament, før beredskabsplanerne udarbejdes? (Vælg alle rigtige)
- [x] Forståelse af forretningens mål og kritiske processer
- [x] Overblik over IT-systemer, infrastruktur og kritiske data
- [x] En klar fordeling af roller og ansvar
- [ ] En færdig aftale om at betale løsesummen ved angreb
- [ ] En garanti fra leverandøren om, at systemerne holder
E: Forretningsforståelsen er forudsætningen: mål og strategi, roller og ansvar, kritiske processer, IT-systemer, infrastruktur og placeringen af kritiske data. Risikostyringen viser, hvor beskyttelsesfokus bør være.

### ber-061
type: match
level: 2
topic: BIA
Q: Par elementerne i en BIA med det spørgsmål, de besvarer.
- Kritikalitetsvurdering => Hvilke processer er forretningskritiske, og hvilke kan vente?
- Konsekvensanalyse => Hvad koster et nedbrud for økonomi, omdømme, jura og drift?
- Afhængigheder => Hvilke systemer, leverandører og ressourcer kræver processen?
- RTO => Hvor hurtigt skal processen være genoprettet?
- RPO => Hvor meget data målt i tid må gå tabt?
E: BIA'en kortlægger processer og systemer, vurderer kritikalitet og konsekvenser, fastsætter RTO og RPO, kortlægger afhængigheder og prioriterer, hvad der skal gendannes først.

### ber-062
type: single
level: 2
topic: BIA
Q: Hvad angiver MAO (Maximum Acceptable Outage) i en BIA?
- [x] Den længste nedetid, en proces kan tåle
- [ ] Den mængde data, der højst må gå tabt
- [ ] Det tidspunkt, hvor backuppen senest er taget
- [ ] Den maksimale bøde for et brud på NIS2
E: MAO svarer til MTD: hvor længe en proces kan være nede, før organisationen tager varig skade. RTO skal ligge inden for MAO, og datatabet styres af RPO.

### ber-063
type: single
level: 3
topic: BIA
Q: En proces kan i en periode udføres manuelt, mens systemet er nede. Hvordan påvirker det BIA'en?
- [x] Den manuelle periode giver mere tid til at genoprette systemet
- [ ] Processen kan fjernes fra BIA'en, fordi den aldrig går i stå
- [ ] RPO bliver automatisk nul, fordi der ikke mistes data
- [ ] Systemet skal gendannes først, fordi det er det mindst kritiske
E: Kan processen køre manuelt i nogle dage, kan systemets genopretningstid (RTO) være tilsvarende længere inden for den maksimale acceptable nedetid. Det påvirker prioriteringen af ressourcer.

### ber-064
type: multi
level: 2
topic: BIA
Q: Hvad er målene med en BIA? (Vælg alle rigtige)
- [x] At kunne prioritere indsatsen ud fra kritikalitet
- [x] At forstå afhængigheder mellem aktiver og processer
- [x] At bekræfte, at backupstrategien passer til RPO
- [ ] At fastlægge medarbejdernes løn under en krise
- [ ] At undgå at teste respons- og genopretningsplaner
E: BIA'en danner grundlag for planer, viser de mest kritiske aktiver og afhængigheder, sikrer at backup matcher RPO, og planerne skal afprøves, så RTO kan overholdes.

### ber-065
type: single
level: 2
topic: Test af planer
Q: Hvad er formålet med at teste beredskabsplanerne regelmæssigt?
- [x] At sikre, at RTO og RPO kan overholdes i praksis
- [ ] At kunne reducere antallet af dokumenter i planen
- [ ] At fjerne behovet for at lave risikovurderinger
- [ ] At opfylde HR-afdelingens krav om efteruddannelse
E: En utestet plan er et gæt. Test viser, om systemer og data faktisk kan genoprettes inden for målene – og hvor planen skal forbedres.

### ber-066
type: single
level: 2
topic: Respond og Recover
Q: Hvilke aktiviteter hører under funktionen Respond i NIST CSF 2.0?
- [x] Hændelsen analyseres, kommunikeres og inddæmmes
- [ ] Systemerne genetableres, og driften normaliseres
- [ ] Aktiverne kortlægges og klassificeres efter værdi
- [ ] Medarbejderne trænes i at genkende phishing-mails
E: Respond dækker hændelseshåndtering (IRP), analyse, kommunikation med interessenter og inddæmning (mitigation). Genetablering af driften er Recover, kortlægning er Identify, og træning er Protect.

### ber-067
type: single
level: 2
topic: Resiliens
Q: Hvad betyder cybersikkerhedsresiliens (modstandskraft)?
- [x] Evnen til at modstå et angreb og genoprette systemer og data
- [ ] Evnen til at forhindre, at nogen hændelse overhovedet opstår
- [ ] Evnen til at betale løsesummen hurtigt uden at miste data
- [ ] Evnen til at flytte driften til en ny leverandør på én dag
E: Resiliens handler om at kunne stå imod og komme hurtigt tilbage. Beredskabsplaner styrker den, fordi organisationen bliver bedre til at gendanne systemer og data.

### ber-068
type: single
level: 2
topic: Planer
Q: Hvilken type risiko adresseres især gennem DRP og BCP tilsammen?
- [x] Driftsmæssig risiko
- [ ] Strategisk risiko
- [ ] Markedsrisiko
- [ ] Politisk risiko
E: DRP og BCP handler om at holde driften kørende og få systemerne tilbage – altså den driftsmæssige (operationelle) risiko.

### ber-069
type: multi
level: 2
topic: Case: EAAA Robotics
scope: module
ref: M14
Q: I modulets case blev hele netværket hos EAAA Robotics krypteret med ransomware. Hvilke forhold før angrebet gjorde skaden større? (Vælg alle rigtige)
- [x] Backup lå på en NAS i det samme netværk
- [x] MFA var kun indført for direktionen
- [x] Der var ingen overvågning eller central logopsamling
- [ ] Sikkerhedsopdateringer blev installeret hver dag
- [ ] Der var en testet incident response-plan
E: Backupserveren blev også krypteret, fordi den var tilsluttet samme netværk. En administrativ konto uden MFA gav adgang til serverne, og uden overvågning opdagede ingen angrebet. Opdateringer kom kun kvartalsvist, og der var ingen incident response-plan.

### ber-070
type: single
level: 3
topic: Case: EAAA Robotics
scope: module
ref: M14
Q: Hvordan blev EAAA Robotics ramt på CIA i modulets case?
- [x] Både fortrolighed, integritet og tilgængelighed blev ramt
- [ ] Tilgængeligheden, men ikke fortrolighed eller integritet
- [ ] Fortroligheden, men ikke tilgængelighed eller integritet
- [ ] Integriteten, men ikke fortrolighed eller tilgængelighed
E: Krypteringen ramte tilgængeligheden, eksfiltrationen af 35 GB data ramte fortroligheden, og de falske fakturaer fra den kompromitterede mailkonto ramte integriteten.

### ber-071
type: single
level: 2
topic: Case: EAAA Robotics
scope: module
ref: M14
Q: Hvad var den største post i EAAA Robotics' direkte tab på omkring 10 mio. kr.?
- [x] Tabt omsætning under produktionsstoppet
- [ ] Ekstern gendannelse og ny hardware
- [ ] Juridiske og GDPR-relaterede omkostninger
- [ ] Tabt omsætning på grund af mistede aftaler
E: Produktionsstoppet kostede ca. 5 mio. kr. Mistet kundetillid kostede 2,2 mio., lækkede produktdata ca. 1 mio., gendannelse og hardware 850.000 og jura og GDPR 0,5 mio. kr.

### ber-072
type: single
level: 2
topic: Case: EAAA Robotics
scope: module
ref: M14
Q: Hvordan kom angriberne først ind hos EAAA Robotics?
- [x] En medarbejder indtastede sit login på en falsk loginside
- [ ] En leverandør med fjernadgang blev kompromitteret først
- [ ] En sårbarhed i produktionens PLC-styringer blev udnyttet
- [ ] En inficeret USB-nøgle blev sat i en server i produktionen
E: En phishing-mail, der lignede en besked fra IT-support, fik en medarbejder i økonomi til at afgive sine adgangsdata. Derfra fik angriberne adgang til mailmiljøet og senere til serverne.

### ber-073
type: multi
level: 2
topic: BIA-skabelon
scope: module
ref: M14
Q: Hvilke oplysninger skulle udfyldes for hver proces i modulets BIA-skabelon? (Vælg alle rigtige)
- [x] Procesejer, afhængigheder og eksterne parter
- [x] RPO, MAO og hvor længe processen kan køre manuelt
- [x] Økonomiske og ikke-økonomiske konsekvenser over tid
- [ ] Medarbejdernes løn og ferieplaner for kvartalet
- [ ] Leverandørernes priser og rabatter på hardware
E: Skabelonen vurderer de økonomiske og ikke-økonomiske konsekvenser fra under en time til over en måned (1–5) og beregner RTO ud fra MAO og den manuelle periode.
