# Modenhedsanalyse

Kilder: Modul 1 (fagets mål: simpel modenhedsanalyse), studieordningen, Hvedebro-casen (Gurlis modenhedsanalyse 2025), bogen kap. 1–3 (modenhed og NIST CSF 2.0).

@area: modenhed

### mod-001
type: single
level: 1
topic: Modenhedsanalyse
Q: Hvad er en modenhedsanalyse i cybersikkerhed?
- [x] En vurdering af, hvor virksomheden står sikkerhedsmæssigt
- [ ] En vurdering af medarbejdernes alder og erfaring i IT-afdelingen
- [ ] En test af, hvor hurtigt systemerne kører under høj belastning
- [ ] En juridisk gennemgang af virksomhedens kontrakter og aftaler
E: Modul 1: "I skal kunne lave en simpel sikkerheds-modenhedsanalyse (hvor er virksomheden sikkerhedsmæssigt)." Den giver et billede af det nuværende niveau på en række områder.

### mod-002
type: single
level: 2
topic: Modenhedsanalyse
Q: Hvad bruges resultatet af en modenhedsanalyse typisk til?
- [x] At prioritere investeringer og lægge en plan for forbedringer
- [ ] At dokumentere over for Datatilsynet, at virksomheden overholder GDPR
- [ ] At beregne præcist, hvor stor risikoen for et angreb er næste år
- [ ] At afgøre, hvilke medarbejdere der skal have en lønforhøjelse
E: Analysen viser, hvor virksomheden står, og hvor hullerne er. Det bruges til prioritering, businesscases og en plan for forbedringer.

### mod-003
type: sort
level: 2
topic: Fremgangsmåde
Q: Sortér trinene i en modenhedsanalyse.
1. Vælg et rammeværktøj for analysen, fx NIST CSF
2. Definér modenhedsniveauerne (skalaen)
3. Kortlæg vurderingsområderne, og hvordan der måles
4. Fastlæg målniveauet ud fra risikoappetitten
5. Vurdér det nuværende niveau, og find hullerne (gap)
6. Udarbejd en rapport, der visualiserer resultatet
7. Brug PDCA til at løfte niveauet mod målet
E: Skala, vurderingsområder og målniveau fastlægges, før man indsamler beviser og scorer det nuværende niveau. Så kan resultatet sammenlignes med målet, gaps identificeres, og PDCA bruges til at løfte organisationen.

### mod-004
type: single
level: 2
topic: Fremgangsmåde
Q: Hvad betyder en "gap-analyse" i forbindelse med modenhed?
- [x] En sammenligning af det nuværende niveau med det ønskede niveau
- [ ] En undersøgelse af huller i firewallen og netværkets opsætning
- [ ] En analyse af, hvilke medarbejdere der mangler adgangskort
- [ ] En beregning af forskellen mellem budget og forbrug i IT
E: Gap'et er afstanden mellem "as-is" og "to-be" for hvert område. Det er de største og mest risikable huller, der skal prioriteres først.

### mod-005
type: multi
level: 2
topic: Fremgangsmåde
Q: Hvilke metoder kan bruges til at indsamle viden til en modenhedsanalyse? (Vælg alle rigtige)
- [x] Interviews med system- og procesejere
- [x] Gennemgang af politikker og dokumentation
- [x] Stikprøver, der viser, om kontroller faktisk virker
- [ ] Gæt ud fra virksomhedens hjemmeside alene
- [ ] Et enkelt spørgsmål til direktøren på gangen
E: Ligesom i procesanalysen skal man "vide noget" frem for at "synes noget": interviews, dokumentgennemgang, spørgeskemaer og observationer eller tekniske stikprøver.

### mod-006
type: single
level: 3
topic: Fremgangsmåde
Q: En afdelingsleder vurderer selv sin afdelings modenhed til det højeste niveau, men der findes ingen dokumentation. Hvad er problemet?
- [x] Selvvurderinger kan overvurdere og bør understøttes af evidens
- [ ] Afdelingslederen har ikke lov til at deltage i en modenhedsanalyse
- [ ] Højeste niveau kræver, at virksomheden er ISO 27001-certificeret
- [ ] Modenhed skal vurderes af en ekstern revisor med certificering
E: En modenhedsvurdering skal bygge på data og dokumentation – ellers risikerer man en "vandmelon": grøn udenpå og rød indeni.

### mod-007
type: sort
level: 2
topic: Modenhedsniveauer
Q: Sortér modenhedsniveauerne på en femtrinsskala fra lavest til højest.
1. Begyndende – sikkerheden er ad hoc og reaktiv
2. Delvis – strukturerede tiltag, men ikke systematisk integreret
3. Defineret – politikker og standarder er beskrevet og implementeret
4. Styret – data og målinger bruges til at overvåge og forbedre
5. Optimeret – konstant forbedring med proaktive strategier
E: Jo højere niveau, jo mere dokumenteret, målt og løbende forbedret er sikkerhedsarbejdet – og jo mindre afhænger det af enkeltpersoner og tilfældigheder.

### mod-008
type: single
level: 2
topic: Modenhedsniveauer
Q: En virksomhed har veldefinerede og implementerede sikkerhedspolitikker og -standarder, men der måles ikke på, om de virker. Hvilket niveau på skalaen begyndende–delvis–defineret–styret–optimeret passer bedst?
- [x] Defineret
- [ ] Delvis
- [ ] Styret
- [ ] Optimeret
E: Veldefinerede og implementerede politikker og standarder svarer til "defineret". Når data og målinger bruges til at overvåge og forbedre, er man "styret", og konstant proaktiv forbedring er "optimeret".

### mod-009
type: single
level: 3
topic: Modenhedsniveauer
Q: I en lille virksomhed er sikkerheden helt afhængig af én medarbejder, der "bare ved", hvad der skal gøres, uden at noget er skrevet ned. Hvilket modenhedsniveau beskriver det?
- [x] Begyndende
- [ ] Defineret
- [ ] Styret
- [ ] Optimeret
E: Sikkerhed, der er ad hoc, reaktiv og afhænger af enkeltpersoner, er det laveste niveau – begyndende. Det minder om udfordringen i Mintzbergs basale struktur: nøglepersonafhængighed og manglende dokumentation.

### mod-010
type: match
level: 2
topic: NIST CSF 2.0
Q: Par NIST CSF's implementeringsniveauer (tiers) med beskrivelsen.
- Partial => Risikostyringen er ad hoc og reaktiv
- Risk Informed => Risici er kendt og godkendt, men ikke styret i hele organisationen
- Repeatable => Risikostyringen er formaliseret i politikker og fulgt konsekvent
- Adaptive => Organisationen tilpasser sig løbende ud fra erfaringer og trusler
E: NIST CSF's tiers beskriver, hvor stringent og integreret risikostyringen er. Bogen nævner, at NIST CSF 2.0 også bruges til modenhedsvurderinger.

### mod-011
type: single
level: 2
topic: NIST CSF 2.0
Q: Hvordan kan en koncern med enheder rundt om i verden bruge NIST CSF 2.0?
- [x] Til at vurdere, hvor godt hver enhed performer på tværs af subkategorierne
- [ ] Til at certificere hver enhed efter den amerikanske standard for sikkerhed
- [ ] Til at fastsætte, hvor meget hver enhed må bruge på sikkerhed om året
- [ ] Til at afgøre, hvilke enheder der skal lukkes efter et cyberangreb
E: NIST CSF 2.0 kan bruges til modenhedsvurderinger, der giver et øjebliksbillede – og kan sammenligne enheder på tværs af funktionernes kategorier og subkategorier.

### mod-012
scope: case
type: match
level: 3
topic: Hvedebros modenhedsanalyse
Q: Gurli vurderer Hvedebros modenhed på en række områder. Par observationen fra casen med det område, den hører til.
- Fætteren har lavet fjernadgang hjemmefra, som ingen har godkendt => Adgangskontrol
- Ingen havde taget backup af robotterne, før de blev lagt ned => Backup-strategi
- Robotterne og administrationen deler samme lokalnet => Netværksarkitektur
- Ingen har taget opgaven med de fysiske nøgler til lageret => Fysisk sikkerhed
- Kundeservice har købt en "server" i Proshop uden om IT => Asset management
E: Gurlis områder er adgangskontrol, backup, awareness, netværksarkitektur, incident response, leverandørsikkerhed, asset management, politikker og procedurer samt fysisk sikkerhed.

### mod-013
scope: case
type: multi
level: 2
topic: Hvedebros modenhedsanalyse
Q: Hvilke områder indgår i Gurlis modenhedsanalyse af Hvedebro? (Vælg alle rigtige)
- [x] Backup-strategi
- [x] Leverandørsikkerhed
- [x] Incident response
- [x] Asset management
- [ ] Markedsføring
- [ ] Rekruttering
E: Gurli vurderer adgangskontrol, backup, awareness, netværksarkitektur, incident response, leverandørsikkerhed, asset management, politikker og procedurer samt fysisk sikkerhed.

### mod-014
scope: case
type: single
level: 2
topic: Hvedebros modenhedsanalyse
Q: Hvilket spørgsmål stiller Gurli om backup-strategien i Hvedebro-casen?
- [x] Er backup automatiseret, testet og offline?
- [ ] Hvor mange medarbejdere kan gendanne data?
- [ ] Hvor meget koster backuppen pr. gigabyte?
- [ ] Hvilket mærke er backupserveren af?
E: Casen: "Backup-strategi: Er backup automatiseret, testet og offline?" Det er de tre egenskaber, der afgør, om backuppen redder virksomheden ved fx ransomware.

### mod-015
scope: case
type: single
level: 2
topic: Hvedebros modenhedsanalyse
Q: Hvilket spørgsmål stiller Gurli om netværksarkitekturen i Hvedebro?
- [x] Adskilles administration, produktion og gæstenetværk?
- [ ] Er der trådløst internet i produktionshallerne?
- [ ] Kører computerne med det samme styresystem?
- [ ] Har virksomheden sit eget internetdomæne?
E: Segmentering betyder, at et angreb i ét netværk (fx administrationen) ikke frit kan sprede sig til produktionen. Det var netop problemet i Hvedebro, hvor alt hang sammen.

### mod-016
scope: case
type: single
level: 3
topic: Hvedebros modenhedsanalyse
Q: Poul er glad for, at produktion og administration "hænger godt sammen" på netværket. Hvorfor er det et sikkerhedsproblem?
- [x] Et angreb i administrationen kan sprede sig til robotterne
- [ ] Det gør netværket langsommere for medarbejderne i administrationen
- [ ] Det betyder, at produktionen ikke kan få adgang til internettet
- [ ] Det er i strid med GDPR at have robotter på samme netværk
E: Uden segmentering kan malware bevæge sig frit mellem kontor-IT og OT. En risikovurdering i klassen nåede frem til, at hele produktionen kunne lukke ved bare én kompromitteret pc.

### mod-017
type: single
level: 2
topic: Modenhed og strategi
Q: Hvordan påvirker organisationens modenhed, hvad sikkerhedsstrategien skal fokusere på?
- [x] En umoden organisation må starte med det mest grundlæggende
- [ ] En umoden organisation bør starte med de mest avancerede tekniske løsninger
- [ ] Modenheden har ingen betydning for, hvad strategien skal fokusere på
- [ ] En moden organisation behøver ikke længere at have en sikkerhedsstrategi
E: Bogen: prioriteringen i Sikkerhedshuset afhænger af modenheden. En mindre moden virksomhed kan med fordel fokusere på politikker og at få sikkerhedsregler ind i onboarding, mens modne organisationer kan gå efter mere avancerede ændringer.

### mod-018
type: single
level: 2
topic: Modenhed og strategi
Q: Hvilket af følgende er et tegn på høj modenhed inden for asset management?
- [x] En CMDB med aktiver, ejere, risikovurderinger og kontrakter
- [ ] Et regneark, som IT-chefen opdaterer, når der er tid til det
- [ ] En mappe med fakturaer på indkøbt IT-udstyr hos bogholderiet
- [ ] At hver medarbejder selv holder styr på sit eget udstyr
E: Bogen nævner, at modenheden er høj der, hvor man har CMDB-systemer (fx ServiceNow) med metadata som ejer, risikovurdering og kontrakter. Andre steder må man starte et sted og tage ét skridt ad gangen.

### mod-019
type: single
level: 3
topic: Modenhed og strategi
Q: En modenhedsanalyse viser lave scorer på både backup og awareness. Hvordan bør der prioriteres?
- [x] Efter risiko – hvor får et hul de største konsekvenser?
- [ ] Alfabetisk – så områderne bliver behandlet i en fast rækkefølge
- [ ] Efter pris – de billigste tiltag skal gennemføres først
- [ ] Efter popularitet – de tiltag, medarbejderne ønsker sig, først
E: Modenhedsanalysen viser hullerne, men prioriteringen skal være risikobaseret: hvilke huller rammer de kritiske processer og kronjuvelerne hårdest? Både manglende backup og manglende awareness kan føre til alvorlige hændelser, så risikovurderingen afgør rækkefølgen.

### mod-020
type: single
level: 2
topic: Modenhedsanalyse
Q: Hvorfor er en høj score i en modenhedsanalyse ikke en garanti for, at virksomheden er sikker?
- [x] Den måler processer, ikke om de virker mod de konkrete trusler
- [ ] Modenhedsanalyser er for strenge og giver derfor for høje scorer
- [ ] En høj score betyder, at virksomheden har købt de dyreste værktøjer
- [ ] Modenhedsanalyser er udviklet til offentlige myndigheder i Danmark
E: Velbeskrevne processer er ikke det samme som effektiv beskyttelse. Derfor skal modenhedsvurderingen kobles med risikovurdering og kontroller ("hvis det ikke er kontrolleret, er det ikke gjort").

### mod-021
type: single
level: 2
topic: Modenhedsanalyse
Q: Hvordan præsenteres resultatet af en modenhedsanalyse ofte for ledelsen?
- [x] Som et overblik pr. område, fx et spindeldiagram
- [ ] Som en komplet liste over logfiler fra virksomhedens systemer
- [ ] Som en teknisk rapport med konfigurationer af firewalls og servere
- [ ] Som en juridisk vurdering af virksomhedens ansvar efter GDPR
E: Et visuelt overblik pr. område (fx spindeldiagram eller heatmap) gør det let for ledelsen at se hullerne – i tråd med bogens råd om at undgå "information overload".

### mod-022
type: single
level: 2
topic: Modenhedsanalyse
Q: Hvorfor bør en modenhedsanalyse gentages med jævne mellemrum?
- [x] For at følge fremdriften og fange ændringer i trusler og forretning
- [ ] Fordi resultatet af en modenhedsanalyse bliver ugyldigt efter præcis tre måneder
- [ ] Fordi revisoren kræver en ny analyse, hver gang en medarbejder stopper
- [ ] For at kunne skifte modenhedsmodel hver gang og sammenligne modellerne
E: En ny måling viser, om planen virker (fremdrift), og fanger ændringer i trusler, systemer og organisation – ligesom PDCA og årshjulet i risikostyringen.

### mod-023
type: sort
level: 2
topic: NIST CSF
Q: Sortér implementeringsniveauerne (tiers) i NIST CSF fra det laveste til det højeste.
1. Partial
2. Risk Informed
3. Repeatable
4. Adaptive
E: Tier 1 (Partial) er ad hoc og reaktiv, tier 2 (Risk Informed) kender risiciene uden at styre dem i hele organisationen, tier 3 (Repeatable) har godkendte og konsekvente processer, og tier 4 (Adaptive) tilpasser sig løbende ud fra erfaringer og trusler.

// ---------- Modul 9: sikkerhedsmodenhed (tilføjet december 2026) ----------

### mod-024
type: single
level: 1
topic: Cybersikkerhedsmodenhed
Q: Hvad giver en vurdering af cybersikkerhedsmodenhed et billede af?
- [x] Hvor godt organisationen har udviklet og indført sine sikkerhedstiltag
- [ ] Hvor mange cyberangreb organisationen vil blive udsat for næste år
- [ ] Hvor gamle organisationens IT-systemer og netværksudstyr er i dag
- [ ] Hvor meget organisationen bruger på IT sammenlignet med branchen
E: Modenheden viser, hvor godt organisationen har udviklet og implementeret sine sikkerhedsforanstaltninger og strategier – hvordan den håndterer risici, opdager trusler, beskytter data og reagerer på hændelser.

### mod-025
type: multi
level: 2
topic: Fordele ved høj modenhed
Q: Hvilke fordele kan en høj sikkerhedsmodenhed give? (Vælg alle rigtige)
- [x] Hurtigere reaktion på trusler
- [x] Øget tillid hos kunder og samarbejdspartnere
- [x] Færre hændelser og et lavere risikoniveau
- [ ] Mindre behov for at træne medarbejderne i sikkerhed
- [ ] Mindre behov for løbende risikostyring
E: Høj modenhed giver hurtigere reaktion, øget tillid og compliance, færre hændelser og forventede besparelser på lang sigt. Træning og risikostyring er netop en del af det, der holder modenheden høj.

### mod-026
type: multi
level: 2
topic: Barrierer
Q: Hvilke barrierer kan man møde i arbejdet med en modenhedsanalyse? (Vælg alle rigtige)
- [x] Begrænsede ressourcer og kompetencer
- [x] Kulturel modstand og lav prioritet
- [x] Uklart ejerskab af opgaverne
- [ ] For mange gode data om sikkerhedsniveauet
- [ ] For stor opbakning fra ledelsen
E: Typiske barrierer er begrænsede ressourcer og kompetencer, kulturel modstand og lav prioritet, teknologisk kompleksitet og uklart ejerskab af opgaverne.

### mod-027
type: match
level: 2
topic: Metoder
Q: Par metoderne til at vurdere sikkerhedsmodenhed med beskrivelsen.
- Selvvurdering => Organisationen vurderer sig selv, fx med et scorecard
- Audit => En intern eller ekstern gennemgang af sikkerheden
- Gap-analyse => Nuværende niveau sammenlignes med det ønskede
- Webværktøj => Et online spørgeskema giver en hurtig indikation
E: Metoderne kan kombineres. En selvvurdering er hurtig, men bør understøttes af evidens. En audit giver en mere uafhængig vurdering, og gap-analysen viser, hvor indsatsen skal ligge.

### mod-028
type: match
level: 2
topic: Vurderingsområder
Q: Par vurderingsområderne i en modenhedsanalyse med det, der vurderes.
- Governance og ledelse => Om sikkerheden er styret med en klar ledelsesforpligtelse
- Risikovurdering og styring => Hvor godt organisationen forstår og styrer sine risici
- Identitet og adgangskontrol => Hvor effektivt adgange og brugeridentiteter håndteres
- Incident management => Hvor hurtigt og effektivt der reageres på hændelser
- Sikkerhedstræning og bevidsthed => Hvor godt medarbejderne forstår og reagerer på trusler
E: Et sjette typisk område er sikkerhedsarkitektur og -design: hvordan systemerne er designet til at være sikre.

### mod-029
type: single
level: 2
topic: Rammeværk
Q: Hvorfor kræver ISO 27001 ekstra arbejde, hvis den skal bruges som ramme for en modenhedsvurdering?
- [x] Standarden har ingen officielle modenhedsniveauer
- [ ] Standarden må ikke bruges af private virksomheder
- [ ] Standarden dækker kun de tekniske sikkerhedstiltag
- [ ] Standarden er udfaset og erstattet af NIST CSF 2.0
E: ISO 27001 skal købes og har ingen officielle modenhedsniveauer, så man må selv definere en skala. NIST CSF og CIS18 er gratis og bruges ofte som ramme for modenhedsvurderinger.

### mod-030
type: single
level: 2
topic: NIST CSF tiers
Q: Hvad er vigtigt at vide om de fire tiers i NIST CSF (Partial, Risk Informed, Repeatable og Adaptive)?
- [x] De er ifølge NIST selv ikke tænkt som modenhedsniveauer
- [ ] De svarer præcist til niveau 1–4 i en ISO 27001-certificering
- [ ] De bruges kun af virksomheder, der er omfattet af NIS2
- [ ] De erstatter de seks funktioner fra version 2.0 og frem
E: Tiers beskriver, hvor stringent organisationens styring af cybersikkerhedsrisici er. De bruges ofte som en modenhedsskala, men NIST understreger, at de ikke er tænkt som modenhedsniveauer. Et "niveau 5" findes ikke i NIST.

### mod-031
type: single
level: 3
topic: Politik- og praksismodenhed
Q: En organisation har veldokumenterede politikker, men de bliver kun i ringe grad fulgt i hverdagen. Hvordan beskrives situationen bedst?
- [x] Høj politikmodenhed, men lav praksismodenhed
- [ ] Høj praksismodenhed, men lav politikmodenhed
- [ ] Høj modenhed på både politik og praksis
- [ ] Lav modenhed på både politik og praksis
E: Politikmodenhed er, hvor godt politikker og standarder opfylder kravene. Praksismodenhed er, hvor godt den faktiske drift opfylder dem – uanset hvad der står i papirerne.

### mod-032
type: multi
level: 3
topic: Politik- og praksismodenhed
Q: Hvad kan det betyde, at en organisation har høj politikmodenhed, men lav praksismodenhed? (Vælg alle rigtige)
- [x] Politikkerne er veldokumenterede, men implementeret i lav grad
- [x] Der er et "compliance gap", hvor praksis ikke følger styringen
- [ ] Organisationen har stærk risikostyring og høj awareness i praksis
- [ ] Organisationen har en effektiv drift, men mangler formelle politikker
E: Gode papirer uden tilsvarende praksis giver et compliance gap. Det omvendte – effektiv drift uden formelle politikker – er høj praksismodenhed og lav politikmodenhed.

### mod-033
type: multi
level: 2
topic: Rammeværk
Q: Hvorfor kan NIST CSF være et godt valg som ramme for en modenhedsanalyse? (Vælg alle rigtige)
- [x] Det er fleksibelt og kan tilpasses organisationens risikoprofil
- [x] Det giver et overblik, der kobler governance og praksis
- [ ] Det kræver certificering og ekstern audit ligesom ISO 27001
- [ ] Det bruges til at vurdere de tekniske kontroller alene
E: NIST CSF er gratis, fleksibelt og giver et strategisk overblik på tværs af de seks funktioner – fra governance til genopretning. Man kan ikke certificeres efter NIST CSF.

### mod-034
type: multi
level: 3
topic: Målniveau
Q: Hvordan hænger målniveauet for modenhed sammen med risikoappetitten? (Vælg alle rigtige)
- [x] Lav risikoappetit taler for et højt modenhedsmål
- [x] Høj risikoappetit kan begrunde et lavere modenhedsmål
- [ ] Målniveauet fastsættes uafhængigt af forretningsstrategien
- [ ] Risikoappetitten påvirker kun de tekniske parametre
E: Målniveauet (target) fastsættes ud fra risikoappetitten og ressourcerne. Vil organisationen tage lille risiko, skal modenheden være høj. Accepterer den mere risiko, kan den bevidst vælge et lavere niveau for at bruge ressourcerne bedre.

### mod-035
type: single
level: 2
topic: Fremgangsmåde
Q: Hvilke beviser indsamles typisk, når det nuværende modenhedsniveau skal scores?
- [x] Politikker, logs, audits og interviews
- [ ] Leverandørens tilbud på nye sikkerhedsløsninger
- [ ] Budgettet for næste års IT-investeringer
- [ ] Antallet af medarbejdere i IT-afdelingen
E: Scoren skal bygge på evidens: dokumenter, logs, resultater fra audits og interviews med dem, der udfører arbejdet. Budget og tilbud siger noget om planerne, ikke om det nuværende niveau.

### mod-036
type: single
level: 2
topic: Fremgangsmåde
Q: Hvorfor bør målniveauet fastlægges, før det nuværende niveau vurderes?
- [x] Så vurderingen kan vise afstanden (gap) til et besluttet mål
- [ ] Så man kan undgå at indsamle beviser for det nuværende niveau
- [ ] Så resultatet altid ender på det højeste niveau i skalaen
- [ ] Så man slipper for at bruge PDCA til at løfte organisationen
E: Med skala, vurderingsområder og målværdier på plads kan vurderingen scores ensartet, og hullerne mellem nuværende og ønsket niveau bliver tydelige. Derefter bruges PDCA til at løfte niveauet.

### mod-037
type: single
level: 2
topic: Visualisering
Q: Hvad viser et radardiagram typisk i en modenhedsanalyse?
- [x] Det nuværende niveau og målniveauet for hvert område
- [ ] Budgettet for sikkerhed fordelt på årets tolv måneder
- [ ] Organisationens hierarki fra direktion til medarbejdere
- [ ] Rækkefølgen af faserne i et ransomware-angreb
E: Et radar- eller spindeldiagram viser hvert vurderingsområde som en akse. Når både nuværende niveau og målniveau tegnes ind, ses hullerne med det samme – og det er let at præsentere for ledelsen.

### mod-038
type: single
level: 2
topic: PDCA
Q: Hvordan bruges PDCA i arbejdet med sikkerhedsmodenhed?
- [x] Til at løfte niveauet løbende gennem planlægning, handling, evaluering og justering
- [ ] Til at beregne afkastet af de sikkerhedskontroller, der allerede er indført
- [ ] Til at erstatte behovet for en formel vurdering af det nuværende niveau
- [ ] Til at fastlægge, hvilke medarbejdere der skal deltage i analysen
E: PDCA er rammen for kontinuerlig forbedring: Planen lægges ud fra gaps, tiltagene gennemføres, effekten måles (fx med en ny modenhedsmåling), og planen justeres.

### mod-039
type: single
level: 2
topic: Modenhedsniveauer
Q: Hvad kendetegner niveauet "styret" på femtrinsskalaen fra begyndende til optimeret?
- [x] Data og målinger bruges til at overvåge og forbedre sikkerheden
- [ ] Politikker og standarder er beskrevet, men følges ikke op
- [ ] Sikkerhedstiltag gennemføres ad hoc, når noget går galt
- [ ] Der er strukturerede tiltag, men de er ikke integrerede
E: Begyndende er ad hoc og reaktivt, delvis er struktureret men ikke integreret, defineret har veldefinerede og implementerede politikker, styret bruger data og målinger, og optimeret forbedrer konstant og proaktivt.

### mod-040
type: single
level: 2
topic: Prisoverslag
scope: module
ref: M9
Q: I modulets prisoverslag for at løfte en virksomhed til niveau 3 – hvilket NIST-område krævede den største investering?
- [x] Protect – fx MFA, segmentering, firewalls og awareness
- [ ] Detect – fx overvågning, logning og SIEM light
- [ ] Identify – fx risikovurdering og asset management
- [ ] Recover – fx backupstrategi og gendannelsestest
E: Protect var estimeret til 600.000 kr. (hardware, licenser og træning). Detect var 400.000 kr., Identify 250.000 kr., Recover 200.000 kr., governance og compliance 150.000 kr. og Respond 125.000 kr.

### mod-041
type: single
level: 2
topic: Prisoverslag
scope: module
ref: M9
Q: Hvad var den samlede estimerede investering i modulets prisoverslag (niveau 3), før de årlige driftsomkostninger?
- [x] 1.725.000 kr.
- [ ] 1.250.000 kr.
- [ ] 2.300.000 kr.
- [ ] 1.125.000 kr.
E: 250.000 + 600.000 + 400.000 + 125.000 + 200.000 + 150.000 = 1.725.000 kr. Beløbet skal periodiseres over implementeringsperioden.

### mod-042
type: sort
level: 2
topic: Tidsplan
scope: module
ref: M9
Q: Sortér aktiviteterne i modulets eksempel på en tidsplan for at løfte modenheden.
1. Politik udarbejdes, og MFA og awarenessplan sættes i gang
2. Netværket sikres, og overvågning og incident response indføres
3. Modenheden måles igen, og planen justeres med PDCA
E: 0–6 måneder: politik, risikotilgang, MFA og planer. 6–18 måneder: netværkssikring, overvågning, backup og incident response-plan. Efter 24 måneder: ny modenhedsmåling og justering.

### mod-043
type: multi
level: 1
topic: Værktøjer
scope: module
ref: M9
Q: Hvilke gratis værktøjer til modenhedsvurdering blev præsenteret i modulet? (Vælg alle rigtige)
- [x] ENISA's værktøj til små og mellemstore virksomheder
- [x] Sikkerhedstjekket på Virksomhedsguiden
- [x] Nedaps Security Maturity Scan
- [ ] Datatilsynets GDPR-certificering
- [ ] CFCS' trusselsvurdering for Danmark
E: Modulet viste Nedaps Security Maturity Scan, ENISA's Cybersecurity Maturity Assessment for SMV'er, Sikkerhedstjekket på Virksomhedsguiden og ICO's information security checklist.

### mod-044
type: single
level: 2
topic: Modenhedsmodel
scope: module
ref: M9
Q: Modulets første eksempel lagde CMM-niveauer ind over NIST CSF's funktioner. Hvad skal man være opmærksom på ved eksemplet?
- [x] Det er ikke en officiel NIST-model og bygger på version 1.1 uden Govern
- [ ] Det er NIST's officielle certificeringsskala for europæiske virksomheder
- [ ] Det erstatter de fire tiers, som NIST har udfaset i version 2.0
- [ ] Det må udelukkende bruges sammen med en ISO 27001-certificering
E: Eksemplet er ikke en officiel NIST-model. Det bruger de fem funktioner fra NIST CSF 1.1 – før Govern kom til i version 2.0.
