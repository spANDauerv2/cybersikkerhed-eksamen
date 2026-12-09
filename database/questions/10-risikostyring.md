# Bogen kap. 4 – Risikostyring

Kilder: Bogen kap. 4, Modul 1 (risikomodel og håndteringsmuligheder), Modul 5 (risikoscore), lærerens risikostyringsmateriale (regnbuemodellen).

@area: risikostyring

### risk-001
type: single
level: 1
topic: Formål
Q: Hvad handler risikostyring om?
- [x] At kende sine risici og styre dem proaktivt – ikke at undgå dem
- [ ] At fjerne alle risici, før organisationen tager nye systemer i brug
- [ ] At overføre de fleste risici til forsikringsselskaber og leverandører
- [ ] At dokumentere risici, så revisoren kan godkende årsregnskabet
E: Alle organisationer er omgivet af risici. Risikostyring handler om at kende dem og tage stilling til håndteringen – det giver bedre strategisk prioritering og ressourceudnyttelse.

### risk-002
type: single
level: 2
topic: Formål
Q: Hvordan forholder cyberrisici sig til organisationens øvrige risici?
- [x] De er en delmængde af de samlede risici og hører med i helheden
- [ ] De er de eneste risici, en moderne organisation behøver at forholde sig til
- [ ] De skal holdes helt adskilt fra økonomiske og miljømæssige risici
- [ ] De er vigtigere end alle andre risici og skal altid prioriteres først
E: Cyberrisici er kun en delmængde – andre risici kan være økonomiske eller miljømæssige. Samlet risikostyring kaldes Enterprise Risk Management, fx understøttet af GRC-systemer.

### risk-003
type: match
level: 1
topic: Begreber
Q: Par de fire centrale risikobegreber med deres definition.
- Aktiv => En ressource, proces, produkt eller et system, der skaber værdi
- Trussel => En hændelse, der kan have en negativ effekt på et aktiv
- Sårbarhed => En fejl eller uhensigtsmæssighed, der gør en trussel mere sandsynlig eller skadelig
- Risiko => Effekten af usikkerhed på organisationens målsætninger
E: Trusler udnytter sårbarheder, og begge øger risikoen – som altid knytter sig til de aktiver, der er vigtige for organisationen.

### risk-004
type: single
level: 1
topic: Begreber
Q: Hvordan definerer ISO 27001 begrebet risiko?
- [x] Effekten af usikkerhed på målsætninger
- [ ] Summen af alle trusler mod organisationen
- [ ] Antallet af sårbarheder i et IT-system
- [ ] Sandsynligheden for et cyberangreb i år
E: ISO definerer risiko neutralt som "effect of uncertainty on objectives". På dansk ses det ofte som en negativ påvirkning, der måles ved sandsynlighed og konsekvens.

### risk-005
type: single
level: 1
topic: Begreber
Q: Hvordan måles en risiko typisk?
- [x] Sandsynlighed gange konsekvens
- [ ] Antal trusler gange antal aktiver
- [ ] Aktivets værdi minus investeringen
- [ ] Antal sårbarheder pr. system
E: Risiko måles ved at vurdere, hvor sandsynligt det er, at en trussel udnytter en sårbarhed, og hvor store konsekvenserne vil være – fx sandsynlighed × konsekvens i en risikomatrix.

### risk-006
type: single
level: 2
topic: Begreber
Q: Hvad er en sårbarhed?
- [x] En svaghed, som en trussel kan udnytte
- [ ] En potentiel hændelse, der kan skade et aktiv
- [ ] En aktør med motiv og evne til at angribe
- [ ] Det økonomiske tab, når en hændelse indtræffer
E: Sårbarheden er svagheden (fx svage koder eller manglende opdateringer). Hændelsen er truslen, aktøren er trusselskilden, og tabet er konsekvensen.

### risk-007
type: multi
level: 3
topic: Begreber
Q: Hvilke af følgende er sårbarheder? (Vælg alle rigtige)
- [x] Uopdaterede softwareprogrammer
- [x] Svage adgangskoder
- [x] Manglende kryptering af følsomme data
- [ ] Phishing-mails til medarbejderne
- [ ] En aktiv hackergruppe
E: Uopdateret software, svage koder og manglende kryptering er svagheder, der kan udnyttes. Phishing-mails er en trussel, og hackergruppen er en trusselsaktør.

### risk-008
type: single
level: 3
topic: Begreber
Q: Hvilket risikobegreb beskriver bedst udsagnet "organisationen mister 20 % af sin omsætning pga. et ransomware-angreb"?
- [x] En risiko – en trussel med en konsekvens for målene
- [ ] En sårbarhed – en svaghed i organisationens IT-systemer
- [ ] En trussel – en hændelse, der kan skade organisationen
- [ ] Et aktiv – noget, der skaber værdi for organisationen
E: Udsagnet kombinerer truslen (ransomware) med en konsekvens for organisationens mål (tab af omsætning) – det er en risiko. Bogen understreger, at opdelingen kan være svær, og at det netop er pointen.

### risk-009
type: single
level: 3
topic: Begreber
Q: En medarbejder skriver sin adgangskode på en seddel under tastaturet. Computeren bruges kun til at udskrive gæstebilletter til kantinen og er ikke forbundet til noget andet. Hvordan bør situationen vurderes?
- [x] Sårbarheden findes, men risikoen er lav uden aktive trusler
- [ ] Risikoen er høj, fordi nedskrevne adgangskoder er kritiske
- [ ] Der er ikke tale om en sårbarhed, fordi koden ikke kan ses fra gangen
- [ ] Det er en trussel, der skal håndteres straks af IT-afdelingen
E: Sårbarheder bliver først rigtig relevante, når der samtidig er en aktiv trussel. Den samme seddel ville være et stort problem ved en computer med adgang til vigtige systemer.

### risk-010
type: single
level: 3
topic: Begreber
Q: Phishing-mails er en tydelig trussel. Hvorfor kan den samlede risiko alligevel være lav?
- [x] Træning og et stærkt spamfilter sænker sandsynligheden
- [ ] Phishing-mails kan ikke ramme virksomheder, der bruger cloud-mail
- [ ] Konsekvensen af phishing er altid lav for mindre virksomheder
- [ ] Phishing betragtes ikke som en risiko i ISO 27001
E: Konsekvensen kan være høj, hvis angrebet lykkes, men med træning og spamfilter er sandsynligheden lav – og dermed bliver den samlede risiko lav.

### risk-011
type: multi
level: 2
topic: Rammeværk
scope: book
ref: K4
Q: Hvilke af følgende er rammeværker eller standarder til risikostyring? (Vælg alle rigtige)
- [x] ISO 27005
- [x] ISO 31000
- [x] NIST SP 800-37
- [x] COBIT 5
- [ ] ISO 9001
- [ ] ITIL
E: Bogen nævner ISO 27005, NIST SP 800-37, COBIT 5 fra ISACA og ISO 31000 – og tager selv udgangspunkt i ISO 27005. ISO 9001 er kvalitetsledelse, og ITIL er IT-servicestyring.

### risk-012
scope: book
ref: K4
type: single
level: 1
topic: Rammeværk
Q: Hvilken standard tager bogens gennemgang af risikostyringsprocessen udgangspunkt i?
- [x] ISO 27005
- [ ] ISO 9001
- [ ] ISO 22301
- [ ] ISO 27002
E: Bogen bruger ISO 27005, som uddyber risikostyringsprocessen. Den bygger på den generelle ISO 31000 og går hånd i hånd med kravene i ISO 27001.

### risk-013
scope: book
ref: K4
type: sort
level: 2
topic: Rammeværk
Q: Sortér de typiske trin i risikostyring, som rammeværkerne peger på ifølge bogen.
1. Udarbejd strategier og politikker for risikostyring
2. Etablér en risikotolerance
3. Kategorisér systemer, data og infrastruktur
4. Foretag risikoidentifikation og vurdering
5. Håndtér risici med sikkerhedsforanstaltninger
6. Vurdér sikkerhedskontrollernes effekt
7. Monitorér sikkerhedskontrollerne
E: Trin 1–3 behandles i bogens kapitel 2 (indsigt og prioritering), og trin 4–7 i kapitel 4.

### risk-014
type: single
level: 2
topic: Risikostyring på rette niveau
Q: Hvorfor er det en dårlig idé at risikovurdere IT-systemerne i alfabetisk rækkefølge?
- [x] Man mister overblikket i stedet for at starte med det vigtigste
- [ ] Man overser systemer, hvis navne begynder med tal eller specialtegn
- [ ] Man får for få systemer med, fordi listen sjældent er fuldstændig
- [ ] Man bryder kravet om at vurdere systemerne i tilfældig orden
E: Organisationer har ofte flere hundrede systemer. Starter man ved "A", løber man tør for pust, og ledelsen får aldrig overblik over de væsentligste risici. Start med de systemer, der er vigtigst for målene.

### risk-015
type: single
level: 2
topic: Risikostyring på rette niveau
scope: book
ref: K4
Q: Hvilke to niveauer af risikovurdering skelner ISO 27005 mellem?
- [x] En overordnet og en detaljeret risikovurdering
- [ ] En teknisk og en juridisk risikovurdering
- [ ] En intern og en ekstern risikovurdering
- [ ] En årlig og en kvartalsvis risikovurdering
E: Den overordnede (high-level) vurdering ser på konsekvenserne af brud på FIT. Den detaljerede ser også på sandsynlighed og håndtering.

### risk-016
type: single
level: 2
topic: Risikostyring på rette niveau
scope: book
ref: K4
Q: Hvad undersøger man i den overordnede risikovurdering ifølge ISO 27005?
- [x] Konsekvenserne ved brud på fortrolighed, integritet og tilgængelighed
- [ ] Den præcise sandsynlighed for hvert enkelt angrebsscenarie i alle systemer
- [ ] De tekniske detaljer i hvert systems konfiguration, logning og opsætning
- [ ] Prisen på de foranstaltninger, der skal håndtere de identificerede risici
E: Den overordnede vurdering finder, hvor konsekvenserne er størst. Først derefter går man i dybden med sandsynlighed og håndtering dér, hvor det giver mest værdi.

### risk-017
scope: book
ref: K4
type: single
level: 2
topic: Risikostyring på rette niveau
Q: Hvor stor en andel af aktiverne har erfaringsmæssigt konsekvenser over ledelsens risikotærskel ifølge bogen?
- [x] Cirka 10–20 %
- [ ] Cirka 40–50 %
- [ ] Cirka 1–2 %
- [ ] Cirka 70–80 %
E: Det er typisk 10–20 % af aktiverne – organisationens "kronjuveler" – der er særligt vigtige at beskytte, og dér bør man undersøge sandsynlighederne.

### risk-018
type: single
level: 2
topic: Risikostyring på rette niveau
Q: Hvad kalder mange organisationer de IT-systemer, hvis kompromittering har konsekvenser over risikotærsklen?
- [x] Kronjuvelerne
- [ ] Støttesystemerne
- [ ] Legacy-systemerne
- [ ] Skygge-IT'en
E: Kronjuvelerne skal man passe særligt godt på. Bogen advarer om, at de ofte beskyttes på linje med andre systemer, så deres risiko hænger sammen med mindre værdifulde aktiver.

### risk-019
type: sort
level: 1
topic: Risikostyringsprocessen
Q: Sortér de fire grundfaser i risikostyringsprocessen.
1. Etablering af kontekst
2. Risikovurdering
3. Risikohåndtering
4. Risikoaccept
E: Konteksten etableres (mål, kerneprocesser, risikoappetit og trusselsbillede), risiciene vurderes, der vælges håndtering, og til sidst accepteres den tilbageværende risiko. Faserne er sjældent helt lineære – man genbesøger ofte tidligere faser.

### risk-020
type: multi
level: 2
topic: Etablering af kontekst
Q: Hvad skal man have en fælles forståelse af i fasen "etablering af kontekst" i risikostyringen? (Vælg alle rigtige)
- [x] Hvilke mål organisationen har
- [x] Hvilke kerneopgaver der er særligt vigtige
- [x] Hvordan det generelle trusselsbillede ser ud
- [ ] Hvilke foranstaltninger der skal købes ind
- [ ] Hvilke risici ledelsen allerede har accepteret
E: Konteksten omfatter mål, kerneopgaver og deres teknologiske understøttelse, hvad der opfattes som alvorlige konsekvenser (risikoappetit) og trusselsbilledet – samt scope, afgrænsning, metode og roller.

### risk-021
type: single
level: 2
topic: Etablering af kontekst
Q: Hvad bør risikovurderingen som udgangspunkt omfatte?
- [x] Hele organisationen – afvigelser kræver en god grund
- [ ] De systemer, som IT-afdelingen selv har udviklet
- [ ] De afdelinger, der har haft hændelser det seneste år
- [ ] De systemer, der har flest eksterne brugere
E: Risikovurderingen bør i udgangspunktet omfatte hele virksomheden. Det strider ikke mod at fokusere på de vigtigste områder – de er jo identificeret ud fra en risikobaseret tilgang.

### risk-022
scope: book
ref: K4
type: single
level: 3
topic: Etablering af kontekst
Q: GastroGenetix er blevet ramt af et angreb, har intet overblik over sine risici og ingen fastlagt risikotærskel. Hvad skal ifølge bogen etableres først, når krisen er afværget?
- [x] Konteksten – mål, kerneopgaver, risikoappetit og trusselsbillede
- [ ] En risikohåndteringsplan med konkrete tekniske foranstaltninger
- [ ] En cyberforsikring, der dækker fremtidige angreb af samme type
- [ ] En ny informationssikkerhedspolitik skrevet af en konsulent
E: Fase 1 er etablering af kontekst. Uden fælles forståelse af mål, kerneopgaver og hvad der er "for meget" (risikoappetit/tærskel), kan man ikke vurdere og prioritere risiciene.

### risk-023
type: sort
level: 2
topic: Risikovurdering
Q: Sortér de tre aktiviteter i en risikovurdering.
1. Identifikation af risici
2. Risikoanalyse
3. Risikoevaluering
E: Først identificeres risiciene, så analyseres de (sandsynlighed og konsekvens), og til sidst evalueres de mod ledelsens kriterier for at prioritere, hvad der skal håndteres.

### risk-024
type: sort
level: 2
topic: Risikovurdering
scope: book
ref: K4
Q: Sortér de fire skridt i risikoidentifikationen, som ISO 27005 anbefaler.
1. Identifikation af aktiver
2. Identifikation af trusler
3. Identifikation af sårbarheder
4. Identifikation af konsekvenser
E: Man starter med aktiverne (gerne via forretningsprocesserne), finder truslerne mod dem, de sårbarheder truslerne kan udnytte, og til sidst konsekvenserne, hvis det sker.

### risk-025
type: single
level: 2
topic: Risikovurdering
Q: Hvordan er det en god idé at gå til identifikationen af aktiver?
- [x] Ved at se på forretningsprocesserne og deres behov
- [ ] Ved at tælle alle computere og servere i bygningerne
- [ ] Ved at spørge finansafdelingen om indkøbspriserne
- [ ] Ved at starte med de ældste systemer i virksomheden
E: Ved at se på, hvad organisationen "laver", forstår man, hvad der sker, hvis en proces ikke kan gennemføres – og hvilke systemer, data og komponenter processen kræver.

### risk-026
type: single
level: 2
topic: Risikovurdering
Q: Hvor kan man finde trusselskataloger, der hjælper med at identificere trusler?
- [x] Fx hos efterretningstjenester og myndigheder
- [ ] I organisationens egen medarbejderhåndbog
- [ ] I leverandørernes prislister og produktkataloger
- [ ] I årsregnskabets noter og ledelsesberetning
E: Trusselskataloger findes fx hos efterretningstjenester og myndigheder – bogen viser et eksempel fra Trafikstyrelsen om cyberspionage mod forretningskritiske data.

### risk-027
type: single
level: 2
topic: Risikovurdering
Q: Hvordan kan man identificere sårbarheder?
- [x] Ved at vurdere effekten af eksisterende kontroller og bruge kataloger
- [ ] Ved at spørge medarbejderne, hvilke systemer de bedst kan lide at arbejde i
- [ ] Ved at kopiere listen over sårbarheder fra en konkurrents risikovurdering
- [ ] Ved at vente på, at angribere udnytter dem, og så registrere dem bagefter
E: Sårbarheder findes i processer, fysiske lokationer, IT-systemer og hos leverandører. Man kan se på de kontroller, der allerede er etableret, og vurdere deres effekt, eller bruge sårbarhedskataloger.

### risk-028
type: multi
level: 2
topic: Risikovurdering
Q: Hvilke typer konsekvenser er det relevant at undersøge, når man vurderer, hvad en hændelse koster? (Vælg alle rigtige)
- [x] Liv og førlighed
- [x] Tabt arbejdstid
- [x] Tabt indtjening
- [x] Bod til leverandører eller bøder
- [ ] Antal logfiler
- [ ] Serverens indkøbspris
E: Bogens fire konsekvenstyper i risikoidentifikationen er liv og førlighed, tabt arbejdstid, tabt indtjening samt bod til leverandører eller bøder.

### risk-029
type: single
level: 2
topic: Risikovurdering
Q: Hvad er en typisk faldgrube i arbejdet med at identificere risici?
- [x] At basere analysen på historiske data frem for fremtiden
- [ ] At inddrage for mange systemejere og forretningsansvarlige
- [ ] At bruge trusselskataloger fra myndighederne som inspiration
- [ ] At vurdere både sandsynlighed og konsekvens for hver risiko
E: Fokuserer man kun på det, der allerede er gået galt, overser man nye trusler. Bogen opfordrer til at kigge fremad – fx på hvordan kunder, markeder og leverandører udvikler sig.

### risk-030
scope: book
ref: K4
type: sort
level: 2
topic: Risikovurdering
Q: Sortér trinene i en trusselsanalyse, som bogen beskriver dem.
1. Definér truslen
2. Identificér de mulige konsekvenser for organisationen
3. Fastsæt en mulig sandsynlighed for, at truslen indtræffer
E: Trusselsanalyse kræver ekspertise – bogen anbefaler at tage en rådgiver eller erfaren kollega med på råd.

### risk-031
scope: book
ref: K4
type: single
level: 2
topic: Risikoanalyse
Q: Hvordan beskriver bogen sandsynlighed i risikoanalysen?
- [x] Produktet af aktuel sårbarhed og frekvens – hvor realistisk hændelsen er
- [ ] Et tal, som ledelsen fastsætter ud fra sin personlige mavefornemmelse
- [ ] Antallet af gange, hændelsen er sket hos konkurrenterne det seneste år
- [ ] En fast værdi fra ISO 27005, som er den samme for alle organisationer
E: Sandsynlighed kan let blive for subjektivt tolket. Det hjælper at tænke på den som et udtryk for, hvor realistisk det er, at hændelsen sker med den skitserede konsekvens i netop denne organisation.

### risk-032
scope: book
ref: K4
type: match
level: 2
topic: Risikoanalyse
Q: Par risikoniveauerne i Digitaliseringsstyrelsens risikomatrix (gengivet i bogen) med den anbefalede reaktion.
- Lav–middel => Bør ikke give anledning til yderligere behandling
- Middel => Bør give anledning til løbende overvågning
- Over middel => Bør give anledning til håndtering
- Høj => Bør håndteres med det samme
E: Matricen kombinerer konsekvens og sandsynlighed til en score. Jo højere score, jo kraftigere og hurtigere reaktion.

### risk-033
scope: book
ref: K4
type: single
level: 3
topic: Risikoanalyse
Q: En risiko vurderes i en 4×4-matrix til sandsynlighed "forventet" (4) og konsekvens "graverende" (4). Hvad betyder det ifølge bogens matrix?
- [x] Høj score (16) – risikoen skal håndteres med det samme
- [ ] Middel score (8) – risikoen skal overvåges løbende
- [ ] Over middel (12) – risikoen bør håndteres på sigt
- [ ] Lav score (4) – risikoen giver ikke anledning til mere
E: 4 × 4 = 16, det højeste felt i matricen: "Høj – bør håndteres med det samme".

### risk-034
type: single
level: 1
topic: Regnbuemodellen
Q: Hvordan beregnes risikoscoren i en klassisk risikomatrix?
- [x] Sandsynlighed × konsekvens
- [ ] Konsekvens − sandsynlighed
- [ ] (Sårbarhed × trussel) / kontroller
- [ ] Konsekvens² × sandsynlighed
E: Risikoscoren er sandsynlighed gange konsekvens. Med skalaer fra 1–5 giver det scorer fra 1 til 25.

### risk-035
type: single
level: 3
topic: Regnbuemodellen
Q: I en 5×5-matrix vurderes phishing til sandsynlighed 5 og konsekvens 4. Hvad er risikoscoren?
- [x] 20
- [ ] 9
- [ ] 1
- [ ] 25
E: 5 × 4 = 20 – en høj risiko, der typisk kræver en handlingsplan. 9 er summen (5 + 4), og 25 er matrixens maksimum.

### risk-036
type: single
level: 3
topic: Regnbuemodellen
Q: Med intervallerne lav (1–7), mellem (8–10) og høj (11–25): hvilket niveau har en risiko med sandsynlighed 2 og konsekvens 4?
- [x] Mellem – score 8
- [ ] Lav – score 6
- [ ] Høj – score 16
- [ ] Lav – score 2
E: 2 × 4 = 8, som ligger i intervallet 8–10 (mellem). 6 er summen af tallene, ikke produktet.

### risk-037
type: single
level: 2
topic: Regnbuemodellen
Q: En risikomatrix har niveauerne lav (1–7), mellem (8–10) og høj (11–25). Hvilket niveau kræver typisk en handlingsplan?
- [x] Høj risiko (11–25)
- [ ] Mellem risiko (8–10)
- [ ] Lav risiko (1–7)
- [ ] Alle niveauer i lige grad
E: Høje risici (11–25) kræver typisk en handlingsplan. Mellem risici overvåges, og lave risici kan ofte accepteres.

### risk-038
type: single
level: 2
topic: Regnbuemodellen
Q: Hvem bør fastlægge, hvad sandsynlighedsskalaen fra 1 til 5 betyder i en organisation?
- [x] Organisationen selv – skalaen defineres individuelt
- [ ] ISO, som fastsætter faste skalaer for alle brancher
- [ ] Datatilsynet, som udsender en national skala hvert år
- [ ] Forsikringsselskabet, der dækker virksomhedens risici
E: Skalaerne skal give mening for netop den organisation – fx hvad "3" betyder i hændelser pr. år. Modul 5 foreslår fx 1 ≈ 0,1/år, 3 ≈ 0,5/år og 5 ≈ 2/år.

### risk-039
type: match
level: 1
topic: Kvalitativ og kvantitativ analyse
Q: Par analysetypen med en fordel og en ulempe ved den.
- Kvalitativ risikoanalyse => Hurtig og billig, men subjektiv og afhængig af de involveredes erfaring
- Kvantitativ risikoanalyse => Præcise tal til økonomiske beslutninger, men kræver detaljerede data
- Hybrid risikoanalyse => Kombinerer de to metoder for et mere robust billede
E: Kvalitativ analyse bruger kategorier som høj/middel/lav. Kvantitativ analyse bruger numeriske værdier og ofte kroner. I praksis kombinerer mange organisationer de to (hybrid).

### risk-040
type: single
level: 2
topic: Kvalitativ og kvantitativ analyse
Q: Hvad er en ulempe ved kvantitativ risikoanalyse?
- [x] Den kræver detaljerede og præcise data, som kan være svære at skaffe
- [ ] Den er subjektiv og afhænger af de involverede personers erfaring
- [ ] Den kan ikke bruges til at understøtte økonomiske beslutninger
- [ ] Den giver kun beskrivende kategorier som høj, middel og lav
E: Kvantitativ analyse er mere objektiv og understøtter økonomiske beslutninger, men den er tidskrævende, dyrere og følsom over for fejl i data og modeller.

### risk-041
type: single
level: 2
topic: Kvalitativ og kvantitativ analyse
Q: Hvad er en fordel ved kvalitativ risikoanalyse?
- [x] Den er hurtig og omkostningseffektiv
- [ ] Den er objektiv og helt konsekvent
- [ ] Den giver præcise tal i kroner
- [ ] Den kræver detaljerede statistikker
E: Kvalitativ analyse er hurtig, billig og kræver ikke dybdegående statistik – men den er subjektiv og kan mangle præcision.

### risk-042
scope: book
ref: K4
type: match
level: 3
topic: Risikoevaluering
Q: Par situationen med den håndtering, bogens figur til visualisering af risici foreslår.
- Høj sårbarhed og konsekvens, lav omkostning til udbedring => Håndtér straks
- Høj sårbarhed og konsekvens, høj omkostning til udbedring => Vurdér nærmere
- Lav sårbarhed og konsekvens, lav omkostning til udbedring => Notér og genbesøg
- Lav sårbarhed og konsekvens, høj omkostning til udbedring => Acceptér straks
E: Figuren kombinerer risikoens størrelse med prisen for at udbedre den. Store, billige risici løses straks, mens små, dyre risici accepteres.

### risk-043
type: single
level: 2
topic: Risikoevaluering
Q: Hvad sker der i risikoevalueringen?
- [x] Risiciene sammenholdes med ledelsens kriterier og prioriteres
- [ ] Risiciene identificeres ud fra trusselskataloger og interviews
- [ ] Risiciene overføres til forsikringsselskabet og leverandørerne
- [ ] Risiciene beregnes som sandsynlighed gange konsekvens
E: Evalueringen færdiggør risikovurderingen: risiciene vurderes i forhold til ledelsens kriterier, så man får et forståeligt billede af, hvad der skal håndteres straks, vurderes eller genbesøges.

### risk-044
type: match
level: 1
topic: Risikohåndtering
Q: Par de fire måder at håndtere en risiko på med deres beskrivelse.
- Risikoreduktion => Implementere risikomitigerende tiltag
- Risikoundgåelse => Ændre forretningsprocessen eller fjerne aktivet
- Risikooverførsel => Typisk via outsourcing og forsikring
- Risikoaccept => På baggrund af den definerede risikoappetit
E: Det mest almindelige er at reducere risikoen til et acceptabelt niveau med et eller flere tiltag. De fire muligheder nævnes også i Modul 1.

### risk-045
type: single
level: 3
topic: Risikohåndtering
Q: En virksomhed stopper med at gemme kundernes kortnumre, fordi risikoen ved at opbevare dem er for stor. Hvilken håndtering er det?
- [x] Risikoundgåelse
- [ ] Risikoreduktion
- [ ] Risikooverførsel
- [ ] Risikoaccept
E: Ved at fjerne aktivet (kortnumrene) og ændre processen forsvinder risikoen – det er undgåelse. Kryptering af numrene ville i stedet være reduktion.

### risk-046
type: single
level: 3
topic: Risikohåndtering
Q: En virksomhed indfører MFA for at gøre det sværere at misbruge stjålne adgangskoder. Hvilken håndtering er det?
- [x] Risikoreduktion
- [ ] Risikoundgåelse
- [ ] Risikooverførsel
- [ ] Risikoaccept
E: MFA er et mitigerende tiltag, der sænker sandsynligheden – altså risikoreduktion. Aktivet og processen fortsætter, og risikoen flyttes ikke til andre.

### risk-047
type: single
level: 3
topic: Risikohåndtering
Q: En risiko har høj sandsynlighed, men meget lav konsekvens. Hvad er ofte den rette håndtering?
- [x] Den kan accepteres eller mindskes billigt
- [ ] Den skal undgås ved at lukke processen ned
- [ ] Den kræver en stor investering i teknik
- [ ] Den skal overføres til en forsikring
E: Hvis konsekvensen er meget lav, er den samlede risiko lille. Den kan ofte accepteres inden for risikoappetitten – eller mindskes, hvis det er billigt.

### risk-048
type: single
level: 2
topic: Risikohåndtering
Q: Hvad er forskellen på at acceptere og at undgå en risiko?
- [x] Undgåelse fjerner aktiviteten, accept er at leve med risikoen
- [ ] Accept fjerner aktiviteten bag risikoen, undgåelse er at leve med den
- [ ] Accept betyder at overføre risikoen til en forsikring eller leverandør
- [ ] Der er ingen forskel – begge betyder, at intet tiltag gennemføres
E: Ved undgåelse ændres processen eller aktivet fjernes, så risikoen forsvinder. Ved accept beslutter man bevidst – ud fra risikoappetitten – at leve med risikoen.

### risk-049
type: multi
level: 2
topic: Risikohåndtering
Q: Hvilke overvejelser bør man gøre sig, før man iværksætter risikomitigerende tiltag? (Vælg alle rigtige)
- [x] Om det økonomisk giver mening ud fra en cost-benefit-tankegang
- [x] Om der er juridiske krav om at indføre tiltaget
- [x] Om påvirkningen på driften er for risikabel
- [ ] Om tiltaget er populært blandt konkurrenterne
- [ ] Om tiltaget kan gennemføres uden dokumentation
E: Cost-benefit, juridiske krav og driftsmæssig påvirkning er bogens tre overvejelser. Nogle gange er påvirkningen på driften så risikabel, at man må leve med risici over tærskelværdien.

### risk-050
type: single
level: 2
topic: Risikohåndtering
Q: Hvad er det vigtigste output fra fase 3, risikohåndtering?
- [x] En risikohåndteringsplan
- [ ] En risikomatrix med scorer
- [ ] Et trusselskatalog for branchen
- [ ] En liste over organisationens aktiver
E: Beslutningen om, hvordan hver risiko håndteres, dokumenteres i en risikohåndteringsplan – et godt dialogredskab med ledelsen om at prioritere ressourcer.

### risk-051
type: single
level: 3
topic: Risikoaccept
Q: En risiko ligger over den godkendte risikotærskel, men det er for dyrt at gøre noget ved den. Hvad er den rette fremgangsmåde?
- [x] Den kan accepteres, men det kræver enighed, fx i sikkerhedsudvalget
- [ ] Den kan ikke accepteres, og processen skal lukkes ned med det samme
- [ ] Systemejeren kan acceptere den selv uden at informere andre
- [ ] Den skal automatisk overføres til den eksterne revisor til vurdering
E: Organisationer må nogle gange acceptere risici over tærskelværdien. Det kræver enighed, og det kan fx være informationssikkerhedsudvalget, der beslutter.

### risk-052
type: match
level: 2
topic: Roller i risikostyring
Q: Par rollerne med deres ansvar i risikostyringen.
- Ledelsen => Overblik over risici og beslutninger om tiltag
- Informationssikkerhedsudvalg eller risikokomité => Løbende indsamling til rapportering og drøftelse i ledelsen
- Systemejer => Sikkerhed og risici knyttet til "sine" systemer
- Dataejer => Sikkerhed og risici knyttet til udvalgte data
E: Bogen nævner også ejere af fysiske aktiver (bygninger, produktionsenheder). Risikostyring kræver tværfaglighed – procesafdelinger, sikkerhedsfunktion og system- og procesejere.

### risk-053
type: single
level: 2
topic: Roller i risikostyring
Q: Hvor ligger ansvaret for risiciene i en organisation?
- [x] Hos de ansvarlige afdelinger i organisationen
- [ ] Hos sikkerhedsafdelingen og CISO'en i fællesskab
- [ ] Hos den interne og eksterne revision
- [ ] Hos IT-leverandørerne og konsulenterne
E: Ansvaret for risiciene ligger ude i de ansvarlige afdelinger – ikke i sikkerhedsafdelingen. Det kræver et stærkt samarbejde og løbende kommunikation på tværs.

### risk-054
type: single
level: 1
topic: Risikoregister
Q: Hvad er et risikoregister?
- [x] En dokumenteret liste over risici med ejer og status
- [ ] En oversigt over alle virksomhedens IT-systemer og licenser
- [ ] En juridisk protokol over behandlinger af personoplysninger
- [ ] Et finansielt værktøj til at rapportere tab til revisoren
E: Risikoregistret samler de identificerede risici med vurdering, håndtering, ejer og status – så de kan følges op løbende.

### risk-055
type: single
level: 1
topic: Risikoregister
Q: Hvad er en risikoejers (risk owner) hovedansvar?
- [x] At eje risikoen og sikre, at den håndteres og følges op
- [ ] At udføre alle tekniske ændringer på systemet selv
- [ ] At godkende virksomhedens samlede budget for året
- [ ] At gennemføre awareness-kampagner for medarbejderne
E: Risikoejeren har ansvaret for, at risikoen bliver behandlet og fulgt op – men behøver ikke selv at udføre de tekniske ændringer.

### risk-056
type: single
level: 2
topic: Rapportering
Q: Hvad kaldes problemet, når en risiko bliver præsenteret grøn for ledelsen, selvom den i virkeligheden er rød?
- [x] Vandmelonudfordringen
- [ ] Papirtigerproblemet
- [ ] Silo-effekten
- [ ] Tjekboks-fælden
E: Jo tættere på topledelsen, jo flere har været inde over vurderingen ("så slemt er det heller ikke"). Risikoen bliver grøn udenpå, men er rød indeni – en vandmelon.

### risk-057
type: single
level: 2
topic: Rapportering
Q: Hvad står SCQA for i forbindelse med ledelsesrapportering?
- [x] Situation, complication, question, answer
- [ ] Scope, controls, quality, assurance
- [ ] Security, compliance, quality, audit
- [ ] Strategy, context, question, action
E: SCQA hjælper med at sikre, at ledelsen kan se situationen, udfordringen, hovedbeslutningspunktet og forslaget til beslutning.

### risk-058
type: multi
level: 2
topic: Rapportering
Q: Hvilke råd gør ledelsesrapportering om risici mere effektiv? (Vælg alle rigtige)
- [x] Afstem tidligt, hvilken type information og hvilket format ledelsen ønsker
- [x] Tildel ejere på nye opgaver, og tag referat af beslutningerne
- [x] Evaluér bagefter, om rapporteringen førte til konkrete beslutninger
- [ ] Brug så mange slides og så meget tekst som muligt for at være grundig
- [ ] Vent med at involvere ledelsen, til hele risikovurderingen er færdig
E: Bogen anbefaler at afstemme format og formål, bruge SCQA, holde løbende dialog med nøglepersoner, tildele ejere, tage referat og evaluere. Mange teksttunge slides er netop det, man skal undgå.

### risk-059
scope: book
ref: K4
type: single
level: 2
topic: Rapportering
Q: Hvad er ifølge bogen "det hemmelige våben", der gør risikostyringen lettere at holde kørende?
- [x] Et levende årshjul, der er booket i ledernes kalendere
- [ ] Et GRC-system, der automatisk beregner risiciene i organisationen
- [ ] En ekstern konsulent, der overtager hele risikostyringen fast
- [ ] En årlig workshop, hvor risiciene vurderes på én dag
E: Et årshjul gør det visuelt, hvilke aktiviteter der sker hvornår. Bogen anbefaler at reservere datoerne i de rette lederes kalendere med det samme, så årshjulet ikke "sander til".

### risk-060
type: single
level: 2
topic: Risikostyring som proces
Q: Hvorfor er risikostyring en iterativ proces?
- [x] Trusler, sårbarheder og organisationen ændrer sig
- [ ] En revisor kræver, at processen gentages hver måned
- [ ] Ledelsen glemmer risiciene, hvis de ikke gentages
- [ ] Risikomatricen bliver ugyldig efter seks måneder
E: Man bliver aldrig færdig med risikostyring. Den gentages med et aftalt interval, så dybde og detalje balanceres med den tid, der bruges.

### risk-061
type: single
level: 2
topic: Etablering af kontekst
Q: Hvilket af følgende er et eksempel på en ekstern faktor, når konteksten for risikostyring etableres?
- [x] Leverandørernes sikkerhedsniveau
- [ ] Afdelingernes interne arbejdsgange
- [ ] Klassifikationen af interne systemer
- [ ] Organisationens egne kompetencer
E: Konteksten omfatter både interne og eksterne forhold. Leverandører, lovgivning og trusselsbillede er eksterne – arbejdsgange, systemer og kompetencer er interne.

### risk-062
type: single
level: 2
topic: Risikohåndtering
Q: Hvad betyder det at mitigere en risiko?
- [x] At reducere sandsynligheden og/eller konsekvensen
- [ ] At acceptere risikoen uden at gøre noget ved den
- [ ] At overføre risikoen til en tredjepart via kontrakt
- [ ] At dokumentere risikoen i risikoregistret
E: Mitigering er risikoreduktion: tiltag, der gør hændelsen mindre sandsynlig og/eller mindre skadelig.


### risk-063
type: sort
level: 3
topic: Risikomatrix
Q: Fire risici er vurderet med sandsynlighed og konsekvens på skalaer fra 1 til 5. Sortér dem fra højeste til laveste risikoscore.
1. Ransomware på filserveren (sandsynlighed 3, konsekvens 5)
2. Phishing mod økonomiafdelingen (sandsynlighed 4, konsekvens 3)
3. Tyveri af en bærbar computer (sandsynlighed 5, konsekvens 2)
4. Strømsvigt i serverrummet (sandsynlighed 2, konsekvens 4)
E: Risikoscore = sandsynlighed × konsekvens: 15, 12, 10 og 8. Tyveriet er det mest sandsynlige, men ikke den største risiko – konsekvensen vejer lige så meget.

### risk-064
type: sort
level: 2
topic: Risikostyringsprocessen
scope: book
ref: K4
Q: Sortér trinene i risikoprocessen efter ISO 31000.
1. Fastlæg omfang, kontekst og kriterier
2. Identificér risici
3. Analysér risici
4. Evaluér risici
5. Håndtér risici
E: Risikovurderingen består af identifikation, analyse og evaluering og kommer efter, at omfang, kontekst og kriterier er fastlagt. Derefter håndteres risiciene. Kommunikation, overvågning og gennemgang foregår hele vejen.

// ---------- Modul 13: risikoanalyse (tilføjet december 2026) ----------

### risk-065
type: multi
level: 2
topic: Risikostyring
Q: Hvad kan risikostyring bruges til i en organisation? (Vælg alle rigtige)
- [x] At få organisationen i tale om sikkerhed
- [x] At begrunde sikkerhedsafdelingens budget
- [x] At prioritere sikkerhedsforanstaltningerne
- [ ] At undgå at involvere ledelsen i sikkerheden
- [ ] At bevise, at der aldrig vil ske hændelser
E: Alt i cybersikkerhed tager udgangspunkt i risikostyring. Den bruges til at få organisationen i tale, til at prioritere, til at skaffe budget og som intern markedsføring – men den kan ikke fjerne enhver risiko.

### risk-066
type: match
level: 2
topic: Etablering af kontekst
Q: Par forholdene med den del af konteksten, de hører til.
- Forretningsmål og værdikæde => Organisatorisk kontekst
- Kritiske aktiver og eksisterende politikker => Interne forhold
- Lovgivning, trusselsbillede og leverandører => Eksterne forhold
E: Den organisatoriske kontekst er mål, værdikæde og compliancekrav. Interne forhold er kritiske aktiver, arkitektur, ressourcer og eksisterende politikker. Eksterne forhold er lovgivning, trusselsbillede, leverandører og den geopolitiske situation.

### risk-067
type: single
level: 2
topic: Etablering af kontekst
Q: Hvilket af følgende hører til de interne forhold, når konteksten for risikostyring etableres?
- [x] Ressourcer og kompetencer til opgaven
- [ ] Den geopolitiske situation
- [ ] Leverandørers sikkerhedsniveau
- [ ] Nye regulatoriske krav
E: Ressourcer og kompetencer (menneskelige, tekniske og økonomiske) er interne forhold. Geopolitik, leverandører og regulering er eksterne forhold.

### risk-068
type: multi
level: 2
topic: Opgaver i risikostyring
Q: Hvilke opgaver indgår i arbejdet med risikostyring? (Vælg alle rigtige)
- [x] At udarbejde politikker for risikostyring
- [x] At fastlægge skalaer for konsekvens og sandsynlighed
- [x] At vurdere og monitorere sikkerhedskontrollernes effekt
- [ ] At outsource hele IT-driften til en leverandør
- [ ] At udvikle virksomhedens marketingstrategi
E: Opgaverne spænder fra politikker, definition af acceptabel risiko og klassifikation af systemer og data over trusselsbillede, skalaer og selve vurderingen til implementering, vurdering og monitorering af kontroller.

### risk-069
type: single
level: 2
topic: Konsekvens
Q: Hvordan angives konsekvensrammen oftest i en risikovurdering?
- [x] Som et beløb i kroner, der kan tabes ved en hændelse
- [ ] Som antallet af systemer, der kan blive ramt
- [ ] Som det antal timer, IT-afdelingen bruger på hændelsen
- [ ] Som en farve, der vælges ud fra mavefornemmelse
E: Konsekvensen beregnes oftest som kroner ved en hændelse, så risici kan sammenlignes. Menneskeliv er dog altid det vigtigste og vægtes højere end penge.

### risk-070
type: match
level: 2
topic: Risikohåndtering
Q: Par eksemplerne med måden, risikoen håndteres på.
- Et ældre system med en uoverskuelig risiko lukkes ned => Risikoundgåelse
- Følsomme data krypteres under transport og opbevaring => Risikoreduktion
- Der købes en cyberforsikring, der dækker økonomiske tab => Risikooverførsel
- En lille, usandsynlig risiko accepteres og dokumenteres formelt => Risikoaccept
E: Undgåelse fjerner aktiviteten eller kilden. Reduktion bruger tekniske, organisatoriske eller fysiske kontroller. Overførsel (deling) flytter risikoen til en anden part, og accept (fastholdelse) sker bevidst inden for tolerancetærsklen.

### risk-071
type: single
level: 3
topic: Risikohåndtering
Q: En virksomhed outsourcer en risikofyldt funktion til en specialiseret leverandør med stærke kontraktlige garantier. Hvilken håndtering er det?
- [x] Risikodeling (overførsel)
- [ ] Risikoundgåelse
- [ ] Risikoreduktion
- [ ] Risikofastholdelse (accept)
E: Risikoen overføres til en anden part – en leverandør eller et forsikringsselskab. Ansvaret for, at det sker forsvarligt, ligger dog stadig hos virksomheden selv.

### risk-072
type: multi
level: 2
topic: Risikoreduktion
Q: Hvilke af følgende er organisatoriske kontroller, der reducerer risiko? (Vælg alle rigtige)
- [x] Politikker og procedurer, fx for adgangskoder
- [x] Regelmæssig awareness-træning af medarbejderne
- [ ] Firewalls og systemer, der registrerer indtrængen
- [ ] Overvågning, låse og besøgsstyring i lokalerne
E: Risikoreduktion kan ske med tekniske kontroller (firewalls, kryptering, MFA), organisatoriske kontroller (politikker, procedurer, træning, backup og gendannelse) og fysiske kontroller (overvågning, låse, besøgsstyring og brandslukning).

### risk-073
type: multi
level: 2
topic: Risikoaccept
Q: Hvad bør der gælde, når en organisation bevidst accepterer en risiko? (Vælg alle rigtige)
- [x] Risikoen ligger inden for tolerancetærsklen
- [x] Beslutningen begrundes i en formel dokumentation
- [x] Den accepterede risiko gennemgås regelmæssigt
- [ ] Risikoen fjernes fra risikoregistret for altid
- [ ] Risikoejeren fritages for at følge op på den
E: Accept er en bevidst og dokumenteret beslutning for risici inden for tolerancetærsklen. Den accepterede risiko har stadig en ejer og gennemgås regelmæssigt, så den bliver inden for acceptable grænser.

### risk-074
type: multi
level: 2
topic: Risikoregister
Q: Hvilke oplysninger indeholder et risikoregister typisk? (Vælg alle rigtige)
- [x] Navn, beskrivelse og klassifikation af risikoen
- [x] Ejeren, der er ansvarlig for risikoen
- [x] Status på behandlingen af risikoen
- [ ] Medarbejdernes adgangskoder til systemerne
- [ ] Leverandørernes priser på sikkerhedsløsninger
E: Et risikoregister samler resultaterne af risikoanalyserne: navn, beskrivelse, klassifikation, ejer, hvornår risikoen senest er observeret, status på behandlingen, næste status og evt. en log.

### risk-075
type: single
level: 2
topic: CIA og risiko
Q: Hvordan hænger CIA-modellen sammen med risikovurderingen?
- [x] Sandsynlighed og konsekvens kan vurderes for hvert af de tre mål
- [ ] CIA bruges kun til at vurdere, hvor store bøderne kan blive
- [ ] CIA erstatter behovet for at vurdere sandsynlighed og konsekvens
- [ ] CIA handler om økonomi, mens risiko handler om teknologi
E: En risiko kan ramme fortrolighed, integritet og tilgængelighed forskelligt. Fx kan et indbrud på et lager især ramme tilgængeligheden og fortroligheden. Det er en helhedsvurdering.

### risk-076
type: multi
level: 2
topic: Ledelsesinformation
Q: Hvilken information om risici er relevant at give ledelsen? (Vælg alle rigtige)
- [x] Et overblik over de væsentligste risici
- [x] Status på mitigeringen af risiciene
- [x] Økonomi og konsekvens ved forslag til nye tiltag
- [ ] Tekniske logfiler fra samtlige servere
- [ ] Hver enkelt medarbejders adgangsrettigheder
E: Ledelsen skal have overblik over risici, status på mitigeringen og økonomien og konsekvensen ved nye tiltag, så den kan træffe beslutninger – ikke tekniske detaljer.

### risk-077
type: single
level: 3
topic: Balancering af risici
Q: Lagerchefen mener, at et indbrud er meget sandsynligt, mens IT-chefen mener, at et ugelangt nedbrud af ordresystemet er meget sandsynligt. Hvordan sammenlignes de to risici bedst?
- [x] Begge vurderes på samme skala som sandsynlighed × konsekvens
- [ ] Den, der har den højeste stilling, får ret i sin vurdering
- [ ] IT-risici prioriteres altid over fysiske risici
- [ ] Den risiko, der blev nævnt først, behandles først
E: En fælles skala for sandsynlighed og konsekvens gør risici sammenlignelige. Risikoscoren (sandsynlighed × konsekvens) afgør prioriteringen – ikke stilling eller rækkefølge.

### risk-078
type: single
level: 2
topic: Risikoklassifikation
scope: module
ref: M13
Q: Hvilke klassifikationer af risici nævnte modulet ud over høj, mellem og lav?
- [x] Critical, high, medium, low og informational
- [ ] Grøn, gul, orange, rød og kritisk sort
- [ ] Ingen, lav, middel, høj og meget høj
- [ ] Acceptabel, tolerabel og uacceptabel risiko
E: Modul 13 nævnte klassifikationen critical, high, medium, low og informational – eller på dansk høj, mellem og lav. Skabelonen brugte farverne grøn (1–7), gul (8–10) og rød (11–25).

### risk-079
type: multi
level: 2
topic: Risikostyring
scope: module
ref: M13
Q: Hvilke udsagn om risikostyring fremhævede modulet? (Vælg alle rigtige)
- [x] Alt i cybersikkerhed tager udgangspunkt i risikostyring
- [x] Risikostyring er intern markedsføring
- [x] Risikostyring er måden, sikkerhedsafdelingen får et budget på
- [ ] Risikostyring er kun nødvendig ved større hændelser
- [ ] Risikostyring er et engangsprojekt, der afsluttes
E: Modulet fremhævede også, at risikostyring er et værktøj til at få organisationen i tale, og at den kan være akademisk, men også simpel. Og: "Risikoprocessen stopper aldrig".

### risk-080
type: single
level: 2
topic: Risikoprocessen
scope: module
ref: M13
Q: Modulet sluttede med budskabet "Risikoprocessen stopper aldrig". Hvad dækker det over?
- [x] Risici genvurderes løbende, fordi trusler og forretning ændrer sig
- [ ] Risikoregistret må aldrig lukkes, før hver risiko er fjernet
- [ ] Risikoanalysen skal gentages, hver gang en medarbejder stopper
- [ ] Risikoejeren skal være til rådighed døgnet rundt hele året
E: Trusselsbillede, systemer og forretning ændrer sig. Derfor er risikostyring en løbende proces med monitorering, opfølgning og nye vurderinger.
