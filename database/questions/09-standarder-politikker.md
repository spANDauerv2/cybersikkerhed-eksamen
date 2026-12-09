# Bogen kap. 3 – Standarder, ISMS og politikker (governance)

Kilder: Bogen kap. 3, Modul 1 (governance, politik og standarder som fagets mål), Modul 6 (ISMS og rammeværk), lærerens governance-materiale.

@area: standarder

### std-001
scope: book
ref: K3
type: multi
level: 2
topic: Konkurrencefordele
Q: Hvilke tre "klumper" af fordele ved at arbejde med cybersikkerhed nævner Industriens Fond i bogen? (Vælg alle rigtige)
- [x] Effektivitet – analysen af processerne afslører forbedringer
- [x] Tillid – hos bestyrelse, kunder og investorer
- [x] Bundlinje – man kan differentiere sig og nogle gange tage en højere pris
- [ ] Færre krav – myndighederne fører mindre tilsyn med virksomheden
- [ ] Lavere skat – sikkerhedsinvesteringer giver særlige fradrag
E: Malene Stidsen (Industriens Fond) nævner effektivitet, tillid og bundlinje. Lovkrav og tilsyn forsvinder ikke, og der er ikke særlige skattefordele.

### std-002
type: single
level: 2
topic: Konkurrencefordele
Q: Hvad sker der typisk, hvis man vælger en standard hurtigt og "hovedløst" går efter flueben i hver tjekboks?
- [x] Projektet bliver en dødssejler uden reel effekt
- [ ] Virksomheden bliver certificeret for hurtigt
- [ ] Standarden bliver for billig at implementere
- [ ] Medarbejderne lærer standarden for godt
E: Uden grundigt benarbejde – forstå lovgivningen og bryde arbejdet ned i prioriterede dele – bliver det en "dødssejler" uden effekt. Forstår man derimod, hvorfor man har valgt en standard, kan det også kommunikeres.

### std-003
type: multi
level: 2
topic: Standarder og rammeværk
Q: Hvilke fordele er der ved at arbejde efter en anerkendt standard? (Vælg alle rigtige)
- [x] Man kommer hele vejen rundt om et emne
- [x] Man får et fælles sprog på tværs af teknikere og jurister
- [x] Man kan let dokumentere sine tiltag over for omverdenen
- [ ] Man slipper for at lave sin egen risikovurdering
- [ ] Man bliver automatisk compliant med al lovgivning
E: Standarder giver fuld dækning af emnet, international erfaring, færdige værktøjer, mulighed for benchmark, fælles sprog og let dokumentation – men de erstatter ikke risikovurderingen eller sikrer automatisk compliance.

### std-004
type: single
level: 1
topic: ISO 27001
Q: Hvad er den korrekte, fulde betegnelse for den nyeste version af ISO 27001?
- [x] ISO/IEC 27001:2022
- [ ] ISO/IEC 27001:2013
- [ ] ISO 27001:2005/NIST
- [ ] ISO/IEC 27002:2022
E: Den korrekte henvisning er ISO/IEC 27001:2022 – IEC (International Electrotechnical Commission) indgår i arbejdet. Standarden udkom første gang i 2005 og blev opdateret i 2013 og 2022. ISO 27002 er vejledningen til foranstaltningerne.

### std-005
type: single
level: 2
topic: ISO 27001
Q: Hvordan kan ISO 27001's tilgang bedst beskrives?
- [x] En risikobaseret metode med selvvalgte, passende foranstaltninger
- [ ] En simpel tjekliste, hvor kontrollerne implementeres i fast rækkefølge
- [ ] En teknisk specifikation af, hvilke firewalls og antivirusprogrammer der skal bruges
- [ ] En lov, som danske virksomheder skal følge, uanset størrelse og branche
E: ISO 27001 er ikke blot en tjekliste: organisationen skal identificere og evaluere sine risici og ud fra det fastlægge og implementere passende sikkerhedsforanstaltninger.

### std-006
type: single
level: 2
topic: ISO 27001
Q: Hvordan defineres en sikkerhedsforanstaltning i ISO 27001:2022?
- [x] Et tiltag, der bevarer og/eller ændrer en risiko
- [ ] En hændelse, der kan skade et aktiv i organisationen
- [ ] En svaghed, som en trussel kan udnytte i et system
- [ ] Et dokument, der beskriver ledelsens risikoappetit
E: En sikkerhedsforanstaltning (tidligere kaldet "kontrol" i ISO 27001:2013) er et tiltag, der bevarer og/eller ændrer en risiko. Den kan være forebyggende, opdagende, korrigerende eller en kombination.

### std-007
type: match
level: 2
topic: ISO 27001
Q: Par typerne af sikkerhedsforanstaltninger med et eksempel.
- Forebyggende => Multifaktorautentifikation, der hindrer misbrug af stjålne koder
- Opdagende => Overvågning og logning, der afslører et igangværende angreb
- Korrigerende => Gendannelse fra backup efter et ransomware-angreb
E: En foranstaltning kan forebygge, opdage eller korrigere – eller en kombination af disse.

### std-008
type: single
level: 1
topic: ISO 27001
Q: Hvad er "Annex A" i ISO 27001?
- [x] En liste over foranstaltninger, som alle skal vurderes
- [ ] En skabelon til virksomhedens informationssikkerhedspolitik
- [ ] En vejledning i, hvordan man bliver certificeret hurtigst
- [ ] En oversigt over EU-lovgivning, som standarden opfylder
E: Annex A er listen over sikkerhedsforanstaltninger (93 i 2022-versionen). Med udgangspunkt i risikovurderingen skal organisationen begrunde, om hver foranstaltning finder anvendelse.

### std-009
type: single
level: 1
topic: ISO 27001
Q: Hvad samler man i et SoA-dokument (Statement of Applicability)?
- [x] Vurderingen af, hvilke foranstaltninger der gælder – og hvorfor
- [ ] Oversigten over medarbejdere, der har adgang til kritiske systemer
- [ ] Beskrivelsen af netværkets opbygning med servere og forbindelser
- [ ] Registreringen af sikkerhedshændelser i den seneste rapportperiode
E: SoA'en dokumenterer for hver foranstaltning i Annex A, om den finder anvendelse, og begrundelsen. Skabeloner findes fx på SikkerDigital.dk.

### std-010
type: single
level: 1
topic: ISO 27001
Q: Hvad er forholdet mellem ISO 27001 og ISO 27002?
- [x] ISO 27002 vejleder i at implementere foranstaltningerne fra 27001
- [ ] ISO 27002 er en konkurrerende standard, der erstatter ISO 27001 i Europa
- [ ] ISO 27002 er den del af ISO 27001, der handler om fysisk sikkerhed
- [ ] ISO 27002 er den amerikanske version af ISO 27001 udgivet af NIST
E: ISO 27002 er et "hjælpedokument" til ISO 27001, der forklarer, hvordan sikkerhedsforanstaltningerne kan implementeres. De to standarder supplerer hinanden.

### std-011
type: single
level: 2
topic: ISO 27001
Q: Hvilke fire temaer er sikkerhedsforanstaltningerne i ISO 27001:2022/27002:2022 grupperet i?
- [x] Organisatoriske, menneskelige, fysiske og teknologiske
- [ ] Identify, Protect, Detect og Respond
- [ ] Strategiske, taktiske, operationelle og tekniske
- [ ] Forebyggende, opdagende, korrigerende og kompenserende
E: De 93 foranstaltninger er fordelt på fire temaer: organisatoriske (37), menneskelige (8), fysiske (14) og teknologiske (34). Identify/Protect/Detect/Respond er NIST CSF-funktioner.

### std-012
type: single
level: 1
topic: ISO 27001
Q: Hvor mange sikkerhedsforanstaltninger indeholder Annex A i ISO 27001:2022?
- [x] 93
- [ ] 18
- [ ] 114
- [ ] 153
E: 2022-versionen har 93 foranstaltninger (2013-versionen havde 114). 18 er antallet af CIS-kontroller, og 153 er antallet af "safeguards" i CIS Controls v8.

### std-013
scope: book
ref: K3
type: multi
level: 2
topic: ISO 27001
Q: Hvad siger bogen om ISO 27001? (Vælg alle rigtige)
- [x] Den er bredt anerkendt – også i Danmark – så man taler samme "sprog"
- [x] Organisationer kan blive certificeret, hvilket kan være en konkurrencefordel
- [x] Den kan opfattes som omfattende og stringent – en "papirtiger"
- [ ] Den er gratis at bruge og opdateres flere gange om året af NIST
- [ ] Den kan ikke kombineres med andre ledelsessystemer som ISO 9001
E: Bogens "5 hurtige" om ISO 27001: bredt anerkendt, certificerbar (et krav for statslige myndigheder), mange vejledninger, men kan være omfattende. Det er NIST CSF, der er gratis og opdateres oftere.

### std-014
type: single
level: 2
topic: ISO 27001
Q: Hvem er i Danmark forpligtet til at følge principperne i ISO 27001?
- [x] Statslige myndigheder
- [ ] Danske virksomheder generelt
- [ ] NIS2-omfattede enheder
- [ ] Virksomheder med en DPO
E: Statslige myndigheder er forpligtet til at følge principperne i ISO 27001. For private virksomheder er standarden frivillig – medmindre kunder eller kontrakter kræver den.

### std-015
type: single
level: 1
topic: NIST CSF 2.0
Q: Hvorfor kaldes NIST CSF 2.0 et rammeværk (framework) og ikke en standard?
- [x] Fordi man ikke kan blive certificeret efter det
- [ ] Fordi det er udviklet til amerikanske myndigheder
- [ ] Fordi det er en EU-lov, der skal implementeres
- [ ] Fordi det mest indeholder tekniske kontroller
E: NIST CSF 2.0 er en bedste praksis, man kan følge for at styre cyberrisici – men man kan ikke lade sig certificere efter det. Derfor kaldes det et rammeværk.

### std-016
type: sort
level: 1
topic: NIST CSF 2.0
Q: Sortér de seks funktioner i NIST CSF 2.0 – med den styrende funktion først og derefter i livscyklussens rækkefølge.
1. Govern (styring)
2. Identify (identificér)
3. Protect (beskyt)
4. Detect (opdag)
5. Respond (håndtér)
6. Recover (genopret)
E: Govern er ny i version 2.0 og sætter retningen for de fem øvrige funktioner. Derefter følger livscyklussen fra at kende sine risici til at genoprette efter en hændelse.

### std-017
type: match
level: 1
topic: NIST CSF 2.0
Q: Par funktionerne i NIST CSF 2.0 med deres beskrivelse.
- Govern => Etablér og monitorér organisationens risikostyring
- Identify => Fastlæg de nuværende risici på cybersikkerhedsområdet
- Protect => Indfør foranstaltninger, der forebygger eller nedbringer risici
- Detect => Find og analysér potentielle angreb og hændelser
- Respond => Reagér, når der er konstateret en hændelse
- Recover => Genopbyg aktiver og processer efter en hændelse
E: Funktionerne brydes ned i kategorier og subkategorier, som hver præsenterer et specifikt aspekt, organisationen kan arbejde med.

### std-018
type: single
level: 2
topic: NIST CSF 2.0
Q: Hvilken funktion blev tilføjet i NIST CSF 2.0?
- [x] Govern
- [ ] Identify
- [ ] Recover
- [ ] Respond
E: Version 2.0 tilføjede Govern (styring) som den overordnede funktion, der styrer de fem klassiske funktioner Identify, Protect, Detect, Respond og Recover.

### std-019
type: multi
level: 2
topic: NIST CSF 2.0
Q: Hvilke udsagn om NIST CSF 2.0 er korrekte? (Vælg alle rigtige)
- [x] Det er gratis og opdateres oftere end ISO 27001
- [x] Det kan bruges til modenhedsvurderinger
- [x] Det var oprindeligt udviklet til kritisk infrastruktur
- [ ] Det beskriver præcist, hvordan hvert mål skal nås
- [ ] Det er mest udbredt i små virksomheder uden IT
E: NIST CSF beskriver målet, men er ikke normativt om vejen dertil. Bogen ser især mellemstore og store organisationer bruge det, fordi det kan være omfattende.

### std-020
type: single
level: 2
topic: NIST CSF 2.0
Q: Hvad betyder det, at NIST CSF ikke er normativt?
- [x] Det beskriver målet, men ikke præcis hvordan organisationen skal nå det
- [ ] Det er ikke juridisk bindende for organisationer uden for USA's grænser
- [ ] Det kan ikke bruges i organisationer, der allerede følger ISO 27001
- [ ] Det gælder kun for normale driftssituationer og ikke for kriser
E: NIST CSF beskriver det mål, der skal arbejdes hen imod. For konkret vejledning kan man dykke ned i NIST's gratis publikationer, guides og værktøjer.

### std-021
type: match
level: 2
topic: Standarder og rammeværk
scope: book
ref: K3
Q: Par standarderne og rammeværkerne med deres fokus.
- ISO 27001 => Krav til et ledelsessystem for informationssikkerhed (ISMS)
- NSIS => Sikringsniveauer for digitale identiteter, fx MitID
- IEC 62443 => Sikkerhed i industrien, fx forsyningsanlæg og maskinanlæg
- ISO 27005 => Styring af informationssikkerhedsrisici
E: ISO 27001 er den centrale standard for informationssikkerhed. NSIS handler om digitale identiteter, IEC 62443 om industrielle anlæg og ISO 27005 om risikostyring.

### std-022
type: single
level: 2
topic: Standarder og rammeværk
Q: Hvad er grundtanken bag de tekniske minimumskrav for statslige myndigheder?
- [x] Nogle tiltag er så vigtige, at de gennemføres uden risikovurdering
- [ ] Tiltagene skal vælges ud fra en grundig og detaljeret risikovurdering
- [ ] Tiltagene skal certificeres af en ekstern revisor, før de må indføres
- [ ] Tiltagene gælder for de systemer, der behandler persondata
E: Minimumskravene er tiltag, der er så grundlæggende og effektive, at de skal gennemføres uanset risikovurderingen – fx opdateringer, MFA, backup og logning. Risikovurderingen bruges til at prioritere alt det, der ligger ud over.

### std-023
scope: book
ref: K3
type: single
level: 2
topic: Standarder og rammeværk
Q: Hvilket af følgende er ifølge bogen et eksempel fra de tekniske minimumskrav for statslige myndigheder 2024?
- [x] Der må ikke anvendes tidligere lækkede passwords
- [ ] Medarbejderne skal certificeres i ISO 27001
- [ ] Data skal opbevares i et dansk datacenter
- [ ] Sikkerhedschefen skal referere til bestyrelsen
E: Eksemplerne i bogen er firewall på alle klienter, intet brug af tidligere lækkede passwords og sikkerhedsopdatering af styresystemer og apps på mobile enheder.

### std-024
type: single
level: 1
topic: Standarder og rammeværk
scope: module
ref: M8B
Q: Hvor mange kontroller indeholder CIS Controls (CIS 18)?
- [x] 18
- [ ] 93
- [ ] 7
- [ ] 10
E: CIS Critical Security Controls består af 18 kontroller (version 8) opdelt i i alt 153 "safeguards". 93 er antallet af foranstaltninger i ISO 27001:2022 Annex A.

### std-025
type: single
level: 2
topic: Standarder og rammeværk
scope: module
ref: M8B
Q: Hvad repræsenterer CIS Implementation Group 1 (IG1)?
- [x] Basal cyberhygiejne – de essentielle minimumstiltag
- [ ] Avancerede tiltag til organisationer med høje krav
- [ ] Krav, der er rettet mod offentlige myndigheder
- [ ] Tiltag, der er rettet mod systemer i skyen
E: CIS opdeler sine safeguards i IG1 (basal cyberhygiejne), IG2 (moderat modenhed) og IG3 (høj modenhed og komplekse trusler).

### std-027
type: single
level: 2
topic: Standarder og rammeværk
scope: book
ref: K3
Q: Hvilken standard har særskilt fokus på industrielle anlæg, fx forsyningsanlæg, maskinanlæg og procesindustri?
- [x] IEC 62443
- [ ] ISO 27005
- [ ] NSIS
- [ ] ISO 22301
E: IEC 62443 handler om sikkerhed i industrielle kommunikationsnetværk og automationssystemer (OT). ISO 27005 er risikostyring, NSIS digitale identiteter og ISO 22301 forretningskontinuitet.

### std-028
type: single
level: 3
topic: Valg af standard
Q: En dansk virksomhed skal ekspandere til det amerikanske marked. Hvilket rammeværk kan være en fordel at kende?
- [x] NIST CSF 2.0
- [ ] NIS2-loven
- [ ] ISO 27002
- [ ] EU's AI Act
E: ISO 27001 har bred udbredelse i Europa, mens NIST CSF 2.0 almindeligvis bruges i USA og kan være en fordel på det amerikanske marked. NIS2 og AI Act er EU-regler.

### std-029
type: multi
level: 2
topic: Valg af standard
Q: Hvilke forhold bør indgå, når man vælger standard eller rammeværk? (Vælg alle rigtige)
- [x] Lovgivningsmæssige og kontraktlige forpligtelser
- [x] Hvor organisationen opererer geografisk
- [x] Om der er behov for en certificering
- [x] Integration med eksisterende ledelsessystemer, fx for kvalitet
- [ ] Hvilken standard konkurrenternes logo henviser til
- [ ] Hvilken standard der har flest sider
E: Bogens syv overvejelser: lov- og kontraktkrav, geografi, branchens og kundernes forventninger, certificeringsmål, tilpasning til eksisterende praksis, integration med andre ledelsessystemer samt ressourcer og ekspertise.

### std-030
type: single
level: 3
topic: Valg af standard
Q: En virksomhed har allerede et certificeret ledelsessystem for kvalitet. Hvorfor kan ISO 27001 være et oplagt valg?
- [x] Den kan integreres mere problemfrit med det eksisterende ledelsessystem
- [ ] Kvalitetscertificeringen giver automatisk en ISO 27001-certificering
- [ ] ISO 27001 er et lovkrav for alle kvalitetscertificerede virksomheder
- [ ] NIST CSF må ikke bruges af virksomheder med en ISO-certificering
E: ISO-standarderne for ledelsessystemer er bygget op på samme måde, så implementering af ISO 27001 kan give en mere problemfri integration med eksisterende ledelsessystemer.

### std-031
type: single
level: 2
topic: Valg af standard
Q: Hvad er rådet bag udtrykket "det perfekte må ikke blive det godes fjende" i sikkerhedsarbejdet?
- [x] Start et sted, læg en plan og tag ét skridt ad gangen
- [ ] Implementér hele standarden på én gang for at undgå huller
- [ ] Vent med at starte, til der er ressourcer til hele standarden
- [ ] Vælg altid det rammeværk, der har færrest krav
E: Mange fortaber sig i detaljer, så implementeringen bliver for kompleks. Begge tilgange lægger op til, at man starter et sted og tager et skridt ad gangen – "Rom blev ikke bygget på en dag".

### std-032
scope: book
ref: K3
type: sort
level: 1
topic: Politikker
Q: Sortér styringsdokumenterne i bogens hierarki fra det mest overordnede til det mest konkrete.
1. Risikoappetit fastsat af ledelsen
2. Informationssikkerhedspolitik
3. Underliggende (emnespecifikke) politikker
4. Procedurer og medarbejderhåndbog
E: Risikoappetitten påvirker informationssikkerhedspolitikken, som sætter retningen for de underliggende politikker, der udmøntes i procedurer og en lettilgængelig medarbejderhåndbog.

### std-033
type: single
level: 2
topic: Politikker
Q: Hvad bør en overordnet informationssikkerhedspolitik IKKE indeholde?
- [x] Referencer til tekniske tiltag og indstillinger
- [ ] Målsætninger for organisationens informationssikkerhed
- [ ] Ledelsens retning for sikkerhedsarbejdet
- [ ] Et tilsagn om løbende forbedring
E: Den overordnede politik sætter retningen – tekniske tiltag og indstillinger hører hjemme i underliggende politikker eller procedurer.

### std-034
scope: book
ref: K3
type: single
level: 2
topic: Politikker
Q: Bogen sammenligner informationssikkerhedspolitikken med en slags "kontrakt". Hvad menes der?
- [x] Et løfte til interessenterne om at overholde den
- [ ] En juridisk aftale mellem organisationen og dens IT-leverandør
- [ ] En ansættelseskontrakt, som alle medarbejdere skal underskrive
- [ ] En aftale med Datatilsynet om, hvordan data må behandles
E: Politikken udstikker retningen og kan ses som et løfte til interessenterne. Den kan også indgå i aftalegrundlaget med eksterne samarbejdspartnere.

### std-035
type: single
level: 2
topic: Politikker
Q: Hvordan skal ledelsens risikoappetit og informationssikkerhedspolitikken hænge sammen?
- [x] De skal være i tråd med hinanden
- [ ] Politikken skal være strengere end appetitten
- [ ] Appetitten skal skrives ind i proceduren
- [ ] De skal godkendes af hver sin ledelse
E: Ønsker ledelsen en meget stram styring, nytter det ikke, at politikken siger, at man arbejder med sikkerhed "ad hoc". Politikken skal afspejle risikoappetitten.

### std-036
type: single
level: 2
topic: Politikker
Q: Hvad gælder typisk for ændringer i en procedure i forhold til ændringer i en politik?
- [x] Mindre ændringer kræver ikke ledelsens godkendelse
- [ ] Procedurer skal godkendes af bestyrelsen ved hver ændring
- [ ] Procedurer ændres samtidig med, at politikken bliver ændret
- [ ] Procedurer ændres af den eksterne revisor efter hver audit
E: Politikker skal igennem review og godkendes af ledelsen. En procedure er langt mere konkret – helt ned til hvilken knap man trykker på – og kan ændres mange gange uden at komme til ledelsen.

### std-037
type: single
level: 2
topic: Politikker
Q: Hvorfor er det en fordel at holde politik, underliggende politikker og procedurer i separate dokumenter?
- [x] Man undgår at drukne i information og i versioner
- [ ] Fordi ISO 27001 forbyder at samle dem i ét fælles dokument
- [ ] Fordi procedurer skal holdes hemmelige for medarbejderne
- [ ] Fordi hvert dokument skal godkendes af en ny revisor
E: Adskillelsen gør det let at slå op, og hvert dokument kan opdateres i sit eget tempo – politikker sjældent og med godkendelse, procedurer ofte.

### std-038
type: single
level: 3
topic: Politikker
Q: En politik for adgangsstyring siger, at "tildelte rettigheder gennemgås hver 3. måned". Hvad er et eksempel på en tilhørende procedure?
- [x] En brugervejledning til at tjekke adgange i et bestemt program
- [ ] En beslutning i bestyrelsen om virksomhedens risikoappetit
- [ ] En liste over virksomhedens IT-leverandører og deres kontrakter
- [ ] En strategi for, hvordan sikkerheden skal udvikles de næste år
E: Bogens eksempel: politikken fastlægger kravet (passende adgangsstyring og kvartalsvis gennemgang), og proceduren er "brugervejledningen" til, hvordan det gøres i netop det program.

### std-039
type: single
level: 2
topic: Politikker
Q: Hvem udvikler som oftest politikkerne, og hvem godkender dem endeligt?
- [x] CISO'en udvikler dem, og CEO/topledelsen godkender dem
- [ ] Revisoren udvikler dem, og CISO'en godkender dem
- [ ] IT-chefen udvikler dem, og medarbejderne godkender dem
- [ ] DPO'en udvikler dem, og Datatilsynet godkender dem
E: Det er som oftest CISO'en, der udvikler politikkerne med hjælp fra relevante medarbejdere, mens CEO/topledelsen godkender endeligt. Politikker er intet værd, før de er godkendt.

### std-040
type: single
level: 2
topic: Politikker
Q: Hvorfor bør en politik bruge ordet "skal" frem for "bør" eller "kunne"?
- [x] "Skal" forpligter, mens "bør" og "kunne" lyder som valgmuligheder
- [ ] "Skal" er et krav fra ISO 27001, mens de andre ord er forbudte
- [ ] "Skal" gør politikken kortere og lettere at oversætte til engelsk
- [ ] "Skal" betyder, at revisoren ikke behøver at kontrollere politikken
E: Et tydeligt sprog er et af bogens fem tjekpunkter. "Bør" og "kunne" giver plads til fortolkning – "skal" forpligter.

### std-041
type: multi
level: 2
topic: Politikker
Q: Hvilke spørgsmål er det godt at stille sig, når en ny politik skal godkendes? (Vælg alle rigtige)
- [x] Har topledelsen endeligt godkendt politikken?
- [x] Er det tydeligt, hvem der står for versionsstyring og opdatering?
- [x] Er der underliggende politikker eller procedurer, så den kan implementeres?
- [ ] Er politikken skrevet så teknisk detaljeret som overhovedet muligt?
- [ ] Er politikken lang nok til at dække alle tekniske indstillinger?
E: Bogens fem spørgsmål: ledelsesgodkendelse, ejerskab og versionsstyring, kommunikation af ændringer og ressourcer, underliggende politikker/procedurer og et tydeligt sprog.

### std-042
type: multi
level: 2
topic: Politikker
Q: Hvad kræver ISO 27001 af informationssikkerhedspolitikken? (Vælg alle rigtige)
- [x] Være passende til organisationens formål og størrelse
- [x] Omfatte målsætninger for informationssikkerhed
- [x] Kommunikeres internt i organisationen
- [x] Være dokumenteret skriftligt
- [ ] Beskrive firewallens tekniske indstillinger
- [ ] Holdes hemmelig for kunderne
E: Politikken skal bl.a. være passende, have målsætninger, kommunikeres internt, være tilgængelig for interessenter, hvis hensigtsmæssigt, og være dokumenteret – "vi havde et møde om det" er ikke nok.

### std-043
type: single
level: 2
topic: Regel og kontrol
Q: Hvorfor gælder princippet "når man har en regel, skal man have en kontrol"?
- [x] Uden kontrol kan man ikke dokumentere sikkerhed eller compliance
- [ ] Fordi kontroller er billigere end regler at indføre i organisationen
- [ ] Fordi revisoren kun må kontrollere regler, der står i ISO 27001
- [ ] Fordi regler uden kontrol automatisk bliver ugyldige efter et år
E: "Hvis det ikke er kontrolleret, er det ikke gjort." Kontrollerne gør det muligt at rapportere status og fremdrift til ledelsen.

### std-044
type: single
level: 2
topic: Regel og kontrol
Q: Hvem bør gennemføre kontrollen af en sikkerhedsforanstaltning?
- [x] En funktionelt uafhængig auditor – intern eller ekstern
- [ ] Den medarbejder, der selv har indført foranstaltningen
- [ ] Den leverandør, der har solgt den tekniske løsning
- [ ] Den systemejer, der har ansvaret for systemet
E: Kontrollen skal gennemføres af en funktionelt (intern eller ekstern) uafhængig auditor – ellers kontrollerer man sig selv.

### std-045
scope: book
ref: K3
type: match
level: 3
topic: Regel og kontrol
Q: Bogen udtrykker regler som tekniske (TF) og organisatoriske (OF) foranstaltninger. Par reglen med typen.
- Der skal tages backup => Teknisk foranstaltning (TF)
- Backuppen skal være air-gapped => Teknisk foranstaltning (TF) – adskilt fra netværket
- Det skal testes, at backuppen virker => Organisatorisk foranstaltning (OF)
E: Til hver regel hører en kontrol: Kan organisationen demonstrere, at der er taget backup? Er backuppen genindlæst og kontrolleret, og er det dokumenteret, at den virker?

### std-046
scope: book
ref: K3
type: single
level: 3
topic: Politikker i praksis
Q: Craft & Styles har politikker i Word, som sjældent opdateres og aldrig er godkendt af ledelsen. Hvad er den mest sandsynlige konsekvens ifølge bogens case?
- [x] De kan ikke svare tilfredsstillende på kundernes spørgsmål og taber ordrer
- [ ] De bliver automatisk fritaget for krav i NIS2, fordi de har politikker
- [ ] Ledelsen bliver personligt ansvarlig for alle tidligere sikkerhedshændelser
- [ ] Datatilsynet overtager ansvaret for at opdatere dokumenterne
E: I casen kan IT-chefen ikke svare tilfredsstillende på kundernes forespørgsler om sikkerhed, og virksomheden taber store opgaver til konkurrenter. Politikker skal være godkendte, ejet og opdaterede.

### std-047
type: single
level: 1
topic: Governance
Q: Hvad er det overordnede formål med governance inden for cybersikkerhed?
- [x] At sikre, at cybersikkerhed er strategisk forankret og styret af ledelsen
- [ ] At sikre, at IT-afdelingen selv bestemmer, hvilke sikkerhedsværktøjer der købes
- [ ] At sikre, at den daglige drift af firewalls og servere kører stabilt
- [ ] At sikre, at virksomheden kan undvære en risikovurdering af sine systemer
E: Governance handler om strategisk styring: ledelsens retning, roller og ansvar, politikker og løbende opfølgning – ikke om den tekniske drift i sig selv.

### std-048
type: single
level: 1
topic: Governance
Q: Hvilken model beskriver den løbende forbedring i et ledelsessystem som ISO 27001?
- [x] PDCA-cyklussen
- [ ] RACI-modellen
- [ ] SWOT-analysen
- [ ] CIA-triaden
E: PDCA-cyklussen bruges til løbende forbedring: planlæg, udfør, kontrollér og forbedr – og start forfra.

### std-049
type: sort
level: 1
topic: Governance
Q: Sortér faserne i PDCA-cyklussen.
1. Plan – planlæg
2. Do – udfør
3. Check – kontrollér
4. Act – forbedr
E: Efter "Act" starter cyklussen forfra, så ledelsessystemet og sikkerheden løbende tilpasses nye trusler, teknologier og krav.

### std-050
type: single
level: 2
topic: Governance
Q: Hvad er en "afvigelse" (non-conformity) i et ledelsessystem som ISO 27001?
- [x] Et forhold, hvor ledelsessystemet ikke lever op til kravene og skal rettes
- [ ] En godkendt undtagelse, hvor en foranstaltning bevidst er fravalgt i SoA
- [ ] En ny type angreb, som endnu ikke er beskrevet i trusselskatalogerne
- [ ] En teknisk sårbarhed, som er fundet ved en scanning af en server
E: En afvigelse er et brud på kravene – typisk fundet ved en intern eller ekstern audit – som skal håndteres med korrigerende handlinger.

### std-051
type: single
level: 2
topic: Governance
Q: Hvorfor er governance en løbende og ikke en statisk proces?
- [x] Trusler, teknologi og lovgivning ændrer sig
- [ ] Ledelsen skal skiftes ud mindst hvert andet år
- [ ] Standarderne forbyder, at politikker er uændrede
- [ ] Revisoren kræver nye dokumenter ved hver audit
E: Når risici, teknologi og krav ændrer sig, skal styringen følge med – derfor PDCA, årshjul og løbende opdatering af politikker og strategi.

### std-052
type: single
level: 2
topic: Governance
Q: Kan ISO 27001 og NIST CSF bruges sammen?
- [x] Ja, de kan supplere hinanden gennem tværgående kontroller
- [ ] Nej, en organisation må følge ét rammeværk ad gangen
- [ ] Ja, men organisationen skal være certificeret efter begge
- [ ] Ja, men det er forbeholdt offentlige myndigheder
E: Rammeværkerne overlapper og kan supplere hinanden: ISO 27001 giver ledelsessystemet og en mulig certificering, mens NIST CSF giver et fleksibelt overblik over funktionerne fra Govern til Recover. Man kan ikke certificeres efter NIST CSF.

### std-053
type: single
level: 3
topic: Valg af standard
Q: En lille virksomhed uden egen IT-afdeling vil hurtigt hæve sit grundlæggende sikkerhedsniveau. Hvad er mest oplagt at starte med?
- [x] Basale tiltag som cyberhygiejne og de nationale råd om digital sikkerhed
- [ ] En fuld ISO 27001-certificering med ekstern audit inden for et år
- [ ] Et døgnbemandet SOC med egne analytikere og avancerede værktøjer
- [ ] Et internt red team, der løbende angriber virksomhedens systemer
E: Små virksomheder får mest ud af basal cyberhygiejne og de nationale råd om digital sikkerhed (overblik, opdatering, sikkert login, backup, adgangsrettigheder osv.). Certificering, SOC og red team er store investeringer for en lille virksomhed.

### std-054
type: sort
level: 1
topic: Politikker
Q: Sortér styringsdokumenterne i dokumenthierarkiet fra det mest overordnede til det mest detaljerede.
1. Informationssikkerhedspolitik
2. Underliggende politikker (standarder)
3. Principper og procedurer
E: Den overordnede politik angiver mål og ansvar for sikkerheden. De underliggende politikker (standarder) uddyber den med specifikke krav på enkelte områder, og principper og procedurer beskriver, hvordan arbejdet udføres, så standarderne opfyldes.

### std-055
type: sort
level: 2
topic: ISO 27001
Q: Sortér trinene i opbygningen af et ISMS efter ISO 27001.
1. Fastlæg kontekst og omfang (scope)
2. Sikr ledelsens forpligtelse og en informationssikkerhedspolitik
3. Gennemfør en risikovurdering
4. Vælg foranstaltninger, og udarbejd en SoA
5. Implementér, overvåg og forbedr løbende
E: Rækkefølgen følger standardens opbygning: kontekst (kap. 4), ledelse og politik (kap. 5), planlægning med risikovurdering og SoA (kap. 6), drift (kap. 8), evaluering (kap. 9) og forbedring (kap. 10).

// ---------- Modul 8A og 8B: governance, politikker og rammeværk (tilføjet december 2026) ----------

### std-056
type: match
level: 1
topic: Governance, strategi og politik
Q: Par begreberne med det, de handler om.
- Governance => Styring, overordnet ramme og ansvarsfordeling
- Strategi => Retning og langsigtede mål for sikkerhedsarbejdet
- Politik => Regler og mål, der gør strategien til praksis
E: Governance er rammen: hvem har ansvaret, og hvordan arbejder vi med sikkerhed? Strategien er den langsigtede plan for at nå sikkerhedsmålene. Politikken er de regler og mål, der gør strategien operationel – og den uddybes i standarder og procedurer (Modul 8).

### std-057
type: single
level: 2
topic: Governance, strategi og politik
Q: En virksomhed har besluttet, hvem der har ansvaret for sikkerheden, og hvordan der rapporteres til ledelsen. Hvad har virksomheden især fastlagt?
- [x] Sin governance – rammen og ansvarsfordelingen
- [ ] Sin strategi – de langsigtede mål og initiativer
- [ ] Sine procedurer – hvordan opgaverne udføres
- [ ] Sin risikoappetit – hvor meget risiko der accepteres
E: Ansvarsfordeling og rapporteringsveje er kernen i governance. Strategien handler om mål og initiativer, procedurerne om det konkrete arbejde, og risikoappetitten om, hvor meget risiko ledelsen vil acceptere.

### std-058
type: multi
level: 1
topic: Governance
Q: Hvilke af følgende er blandt de syv hovedområder, som governance bør dække? (Vælg alle rigtige)
- [x] Ledelsesansvar
- [x] Compliance
- [x] Overvågning og rapportering
- [x] Roller og ansvar
- [ ] Produktudvikling
- [ ] Markedsføring og salg
E: De syv hovedområder er ledelsesansvar, politikker og standarder, risikostyring, compliance, overvågning og rapportering, forbedringsprocesser samt roller og ansvar. Produktudvikling og markedsføring er forretningsområder, ikke dele af sikkerhedens governance.

### std-059
type: single
level: 2
topic: Governance
Q: Hvilket af governancens hovedområder handler om at evaluere sikkerhedsforanstaltningerne og justere politikkerne, når lovgivning, trusler eller teknologi ændrer sig?
- [x] Forbedringsprocesser
- [ ] Ledelsesansvar
- [ ] Overvågning og rapportering
- [ ] Roller og ansvar
E: Governance er en kontinuerlig proces. Forbedringsprocesserne sikrer, at foranstaltninger evalueres og politikker justeres. Overvågning og rapportering handler om at følge sikkerhedstilstanden og rapportere hændelser til ledelsen.

### std-060
type: single
level: 2
topic: Governance
Q: Hvorfor er ledelsesansvar et af de vigtigste områder i governance?
- [x] Ledelsen sætter tone og retning for sikkerhedsarbejdet
- [ ] Ledelsen skal selv konfigurere de kritiske sikkerhedssystemer
- [ ] Ledelsen godkender hver enkelt medarbejders adgangsrettigheder
- [ ] Ledelsen er den part, der skal udføre alle interne audits
E: Uden en engageret ledelse bliver sikkerhed ikke prioriteret. Ledelsen fastlægger retningen for sikkerhedsstrategien og sætter tonen for kulturen – den udfører ikke selv de tekniske og kontrollerende opgaver.

### std-061
type: match
level: 1
topic: Politikker, standarder og procedurer
Q: Par dokumenttypen med dens indhold.
- Informationssikkerhedspolitik => Overordnede mål og ansvar for sikkerheden
- Underliggende politik (standard) => Specifikke krav på et bestemt område
- Procedure => Beskrivelse af, hvordan arbejdet udføres rigtigt
E: Politikken er den overordnede retning, standarderne uddyber den med specifikke krav og retningslinjer, og procedurerne beskriver arbejdsprocessen – hvordan man gør det rigtigt.

### std-062
type: single
level: 2
topic: Politikker, standarder og procedurer
Q: Hvad gælder typisk for målgruppen for sikkerhedspolitikken og de underliggende standarder?
- [x] Politikken gælder alle, mens en standard kan have en mindre målgruppe
- [ ] Standarderne gælder alle, mens politikken er rettet mod ledelsen
- [ ] Begge er rettet mod IT-afdelingen og sikkerhedsfunktionen
- [ ] Politikken er fortrolig, mens standarderne deles med kunderne
E: Politikken er relevant for alle medarbejdere – og skal kunne udleveres til kunder. En standard for fx drift af servere er derimod rettet mod en mindre gruppe, der arbejder med netop det område.

### std-063
type: multi
level: 2
topic: Kendte standarder
Q: Hvilke fordele kan der være ved at bruge en kendt standard som ISO 27001? (Vælg alle rigtige)
- [x] Den kan styrke virksomhedens konkurrenceevne
- [x] Den hjælper med at komme i gang uden at starte fra bunden
- [x] Den kan være et krav fra kunder og samarbejdspartnere
- [ ] Den fjerner behovet for selv at vurdere risiciene
- [ ] Den gør virksomheden fri af lovkrav som NIS2 og GDPR
E: Kendte standarder giver fælles forståelse, kan være et markedskrav, styrker konkurrenceevne og tillid og fungerer som et kvalitetsstempel. De erstatter hverken virksomhedens egen risikovurdering eller lovgivningen – men de kan hjælpe med at opfylde den.

### std-064
type: multi
level: 2
topic: Kundekrav
Q: Hvad kan kunder efterspørge for at vurdere en leverandørs cybersikkerhed? (Vælg alle rigtige)
- [x] Virksomhedens sikkerhedspolitik og -strategi
- [x] Dokumentation for overholdelse af standarder
- [x] Mulighed for at gennemføre audits hos leverandøren
- [ ] Fuld administratoradgang til leverandørens systemer
- [ ] En garanti for, at hændelser aldrig vil ske
E: Kunder efterspørger fx sikkerhedspolitik, overholdelse af standarder som ISO, dokumentation og rapportering om sikkerhed og mulighed for audits. Ingen leverandør kan garantere mod hændelser, og kunden har ikke brug for fuld adgang til leverandørens systemer.

### std-065
type: sort
level: 2
topic: Politikker og standarder
Q: Sortér forløbet, når politikker og standarder udvikles og bruges.
1. Behovsanalyse – hvor er der brug for politik og standarder?
2. Involvering af ledelse, jura, IT og andre interessenter
3. Dokumentation i et klart, forståeligt og målbart sprog
4. Implementering gennem kommunikation og træning
5. Kontrol af, om politikker og standarder efterleves
6. Evaluering og forbedring ud fra audits og feedback
E: Først afdækkes behovet, så inddrages interessenterne, og politikken skrives. Derefter implementeres den gennem kommunikation, træning og integration i arbejdsgangene. Efterlevelsen kontrolleres, og politikkerne evalueres og forbedres løbende.

### std-066
type: multi
level: 2
topic: Kontrol af efterlevelse
Q: Hvordan kan en organisation kontrollere, at politikker og standarder faktisk efterleves? (Vælg alle rigtige)
- [x] Regelmæssige kontroller og inspektioner
- [x] Automatiseret overvågning, fx via logfiler
- [x] Feedback fra medarbejderne om problemer i praksis
- [ ] En underskrift fra alle ved ansættelsen
- [ ] Kontrol først ved næste certificering
E: Kontrolmekanismer, overvågningsteknologier og medarbejderfeedback viser, om reglerne følges, og hvor de ikke virker i praksis. En underskrift eller en kontrol hvert tredje år siger ikke noget om den daglige efterlevelse.

### std-067
type: single
level: 2
topic: Politikker og standarder
Q: Hvad er et fornuftigt første skridt, når behovet for politikker og standarder skal defineres?
- [x] At kortlægge organisationens aktiver og forretning
- [ ] At købe et overvågningsværktøj, der kan måle efterlevelsen
- [ ] At kopiere en anden virksomheds politik uden ændringer
- [ ] At lade IT-afdelingen skrive politikken uden andres input
E: Man starter med at kende sin virksomhed – aktiver, processer og forretningsmodel (fx BMC og procesanalyse). Derefter vurderes trusler, lovkrav og konsekvenser af brud, og alt holdes op mod strategiens mål.

### std-068
type: match
level: 2
topic: ISO 27000-familien
scope: module
ref: M8B
Q: Par standarderne i ISO 27000-familien med deres fokus.
- ISO 27001 => Krav til ledelsessystemet for informationssikkerhed (ISMS)
- ISO 27002 => Vejledning i de enkelte sikkerhedsforanstaltninger
- ISO 27005 => Styring af informationssikkerhedsrisici
- ISO 27701 => Ledelsessystem for privatlivsbeskyttelse (PIMS)
- ISO 27017 => Sikkerhed i cloudtjenester
E: ISO 27001 stiller kravene til ISMS'et, 27002 uddyber foranstaltningerne, og 27005 handler om risikostyring. ISO 27701 er et ledelsessystem for privatlivsbeskyttelse, der understøtter GDPR, og 27017/27018 handler om cloud.

### std-069
type: single
level: 1
topic: ISO 27000-familien
scope: module
ref: M8B
Q: Hvilken standard beskriver et ledelsessystem for privatlivsbeskyttelse (PIMS), der understøtter GDPR?
- [x] ISO 27701
- [ ] ISO 27005
- [ ] ISO 27017
- [ ] ISO 22301
E: ISO 27701 beskriver et Privacy Information Management System og har været en selvstændig standard siden 2025. ISO 27005 er risikostyring, ISO 27017 cloudsikkerhed og ISO 22301 forretningskontinuitet.

### std-070
type: sort
level: 2
topic: ISO 27001
Q: Sortér de hovedafsnit i ISO 27001, der stiller krav til ISMS'et, i standardens rækkefølge.
1. Organisationens kontekst
2. Ledelse
3. Planlægning
4. Support
5. Drift
6. Præstationsvurdering
7. Forbedring
E: Det er klausul 4–10 (klausul 1–3 er omfang, referencer og termer). Rækkefølgen følger PDCA: kontekst, ledelse og planlægning (plan), support og drift (do), præstationsvurdering (check) og forbedring (act).

### std-071
type: match
level: 2
topic: ISO 27001
Q: Par hovedafsnittene i ISO 27001 med indholdet.
- Organisationens kontekst => Interne og eksterne forhold og ISMS'ets omfang
- Ledelse => Ledelsens ansvar og forpligtelse til sikkerheden
- Planlægning => Processen for risikovurdering og risikobehandling
- Support => Ressourcer, kompetencer, bevidsthed og kommunikation
- Forbedring => Håndtering af afvigelser med korrigerende handlinger
E: Drift dækker planlægning og kontrol af driften af ISMS'et, og præstationsvurdering dækker overvågning, måling, analyse og evaluering.

### std-072
type: match
level: 1
topic: ISO 27002
Q: Par de fire temaer i ISO 27002 med et eksempel på en foranstaltning.
- Organisatoriske => Politikker og fordeling af roller
- Menneskelige => Awareness og onboarding af nye medarbejdere
- Fysiske => Adgangskontrol til bygninger og lokaler
- Teknologiske => Backup, adgangsstyring og netværkssikkerhed
E: ISO 27002:2022 samler de 93 foranstaltninger i fire temaer. Bemærk forskellen på fysisk adgangskontrol (låse, kort) og teknologisk adgangsstyring (brugere og rettigheder i systemerne).

### std-073
type: single
level: 2
topic: ISO 27001 og 27002
Q: Hvordan hænger bilag A i ISO 27001 sammen med ISO 27002?
- [x] Det er de samme 93 foranstaltninger, som ISO 27002 uddyber
- [ ] Bilag A rummer 93 krav, mens ISO 27002 har 18 andre kontroller
- [ ] ISO 27002 er en lovpligtig version af bilag A for myndigheder
- [ ] Bilag A gælder cloud, mens ISO 27002 gælder lokale systemer
E: Bilag A lister de 93 foranstaltninger, som organisationen sammenligner sine egne med i risikobehandlingen og anvendelseserklæringen (SoA). ISO 27002 uddyber de samme 93 med formål, vejledning og attributter.

### std-074
type: single
level: 1
topic: NIST CSF 2.0
Q: Under hvilken funktion i NIST CSF 2.0 hører styring af risici i forsyningskæden (cybersecurity supply chain risk management)?
- [x] Govern
- [ ] Identify
- [ ] Protect
- [ ] Respond
E: Govern rummer organisatorisk kontekst, risikostrategi, roller og ansvar, politik, oversight og styring af risici i forsyningskæden – kortlægning af afhængigheder og leverandørrelaterede risici.

### std-075
type: match
level: 2
topic: NIST CSF 2.0
Q: Par aktiviteten med den funktion i NIST CSF 2.0, den hører til.
- Roller, ansvar og beføjelser fastlægges => Govern
- Hardware, software og data kortlægges og klassificeres => Identify
- Identiteter og adgange styres, og medarbejderne trænes => Protect
- Netværk og logs overvåges for unormal aktivitet => Detect
- Skaden inddæmmes, og hændelsen analyseres => Respond
- Genopretningsplanen iværksættes, og driften genetableres => Recover
E: Asset management og risikovurdering er Identify. Adgangsstyring, awareness, datasikkerhed og platformsikkerhed er Protect. Kontinuerlig overvågning og analyse af events er Detect. Hændelseshåndtering, analyse, kommunikation og inddæmning er Respond, og genopretning er Recover.

### std-076
type: single
level: 2
topic: NIST CSF 2.0
Q: En virksomhed indfører awareness-træning for alle medarbejdere. Hvilken funktion i NIST CSF 2.0 styrker den især?
- [x] Protect
- [ ] Identify
- [ ] Detect
- [ ] Govern
E: "Awareness and Training" er en kategori under Protect sammen med adgangsstyring, datasikkerhed, platformsikkerhed og en modstandsdygtig infrastruktur.

### std-077
type: single
level: 1
topic: CIS18
scope: module
ref: M8B
Q: Hvor mange konkrete kontroller (safeguards) rummer CIS18 i alt, fordelt på de 18 kontrolområder?
- [x] 153
- [ ] 93
- [ ] 114
- [ ] 18
E: CIS18 har 18 kontrolområder med i alt 153 safeguards. 93 er antallet af foranstaltninger i ISO 27001:2022, og 114 var antallet i den gamle version fra 2013.

### std-078
type: single
level: 2
topic: CIS18
scope: module
ref: M8B
Q: Hvad er en styrke ved CIS18 sammenlignet med mere overordnede rammeværk?
- [x] Kontrollerne er konkrete, målbare og kan prioriteres
- [ ] Rammeværket giver en certificering, der anerkendes i EU
- [ ] Kontrollerne dækker primært ledelse og organisation
- [ ] Rammeværket er et lovkrav for virksomheder under NIS2
E: CIS18 er praktisk og operationelt med klare, målbare kontroller, og implementeringsgrupperne gør det muligt at tage de mest effektive kontroller først. Kontrollerne er overvejende tekniske, og CIS18 er hverken en certificering eller et lovkrav.

### std-079
type: multi
level: 2
topic: CIS18
scope: module
ref: M8B
Q: Hvilke udfordringer er der ved at indføre CIS18? (Vælg alle rigtige)
- [x] Det kræver tid, ekspertise og penge at implementere
- [x] Medarbejdernes adfærd og kultur skal ændres
- [x] Ældre systemer og kompleks infrastruktur kan stå i vejen
- [ ] Kontrollerne kan ikke kombineres med ISO 27001
- [ ] Rammeværket mangler konkrete og målbare kontroller
E: Udfordringerne er ressourcer, forandringsledelse (adfærd, awareness og kultur), tekniske barrierer som legacy-systemer og at undgå dobbeltarbejde med andre standarder. CIS18 kan netop kombineres med ISO 27001 og NIS2, og kontrollerne er konkrete.

### std-080
type: single
level: 2
topic: CIS18
scope: module
ref: M8B
Q: Hvordan prioriteres implementeringen af CIS18 typisk?
- [x] IG1 først, derefter IG2 og IG3 afhængigt af modenhed
- [ ] IG3 først, så de mest avancerede trusler håndteres tidligt
- [ ] Alle 153 kontroller indføres samtidig for at undgå huller
- [ ] Kontrolområderne tages i alfabetisk rækkefølge efter navn
E: IG1 er basal cyberhygiejne og minimumskrav for alle. IG2 og IG3 bygger ovenpå, når organisationens størrelse, modenhed, risikoprofil og ressourcer kræver det.

### std-081
type: single
level: 2
topic: Rammeværk
scope: module
ref: M8B
Q: Hvordan kan CIS18 supplere ISO 27001 og NIS2?
- [x] Ved at være konkret om, hvad der skal gøres i praksis
- [ ] Ved at erstatte behovet for en ledelsesforankret politik
- [ ] Ved at give en certificering, som NIS2 kræver af alle
- [ ] Ved at fastlægge bøderne ved manglende efterlevelse
E: ISO 27001 og NIS2 beskriver især, hvad man skal have. CIS18 er konkret om, hvad der skal gøres, og kan derfor bruges som praktisk supplement – uden at erstatte politik og ledelsesforankring.

### std-082
type: single
level: 1
topic: Rammeværk
Q: Hvad kendetegner forskellen på ISO 27001 og NIST CSF?
- [x] ISO er en standard, mens NIST CSF er en gratis best practice
- [ ] ISO er gratis, mens NIST CSF skal købes hos udgiveren
- [ ] ISO er teknisk, mens NIST CSF kun handler om ledelse
- [ ] ISO gælder i USA, mens NIST CSF er en europæisk ramme
E: ISO 27001 er en international standard, som skal købes, og som man kan certificeres efter. NIST CSF er en gratis best practice fra et amerikansk institut, der bruges globalt, men man kan ikke certificeres efter den.

### std-083
type: multi
level: 2
topic: Governance
Q: Hvilke udsagn om governance er korrekte? (Vælg alle rigtige)
- [x] Governance kræver, at sikkerhedsarbejdet er risikobaseret og systematisk
- [x] Effektiv governance kræver ledelsesengagement og løbende forbedring
- [ ] Governance vedrører først og fremmest de operationelle IT-processer
- [ ] Governance er en statisk ramme, der ikke ændres efter implementering
E: Governance sikrer, at sikkerhed er strategisk forankret, risikobaseret og systematisk – med ledelsesengagement, struktur og løbende forbedring. Det er ikke en driftsopgave og ikke en statisk ramme.

### std-084
type: multi
level: 2
topic: Audit
Q: Hvilke udsagn om audits er korrekte? (Vælg alle rigtige)
- [x] Interne audits vurderer, om politikkerne bliver overholdt
- [x] Resultaterne af en audit kan bruges til at forbedre sikkerheden
- [ ] Audits er kun nødvendige, når der skal ske en ekstern certificering
- [ ] En audit udføres bedst af den, der selv har indført kontrollen
E: Interne audits kontrollerer efterlevelsen, og resultaterne bruges til forbedringer (PDCA). Audits er relevante uanset certificering, og de bør udføres af en funktionelt uafhængig person.

### std-085
type: single
level: 2
topic: Skabeloner
scope: module
ref: M8A
Q: Hvilke skabeloner pegede modulet på som udgangspunkt for en første sikkerhedspolitik?
- [x] En simpel skabelon fra Cyberpilot og en fra Dansk Industri
- [ ] En færdig politik fra Datatilsynet og en fra Finanstilsynet
- [ ] En ISO 27001-certificeringspakke og en NIST-tjekliste
- [ ] En skabelon fra CFCS og en fra Center for Internet Security
E: Modul 8 lagde en simpel sikkerhedspolitik fra Cyberpilot og en skabelon fra Dansk Industri i Canvas – med budskabet, at man skal starte et sted (KISS).

### std-086
type: single
level: 2
topic: Politikker
scope: module
ref: M8A
Q: Modulet anbefalede KISS, når man skal i gang med en sikkerhedspolitik. Hvad betyder det?
- [x] Hold det enkelt – man skal starte et sted
- [ ] Kontrollér, implementér, sikr og styr
- [ ] Køb ISO-standarden, før arbejdet startes
- [ ] Kortlæg hvert system, før politikken skrives
E: KISS står for "Keep It Simple, Stupid". Version 1 af politikken skal ikke være perfekt – den skal være relevant, klar og tilpasset virksomhedens modenhed, og så forbedres den løbende.

### std-087
type: single
level: 2
topic: Governance
scope: module
ref: M8A
Q: Modulet brugte CISA's definition af cybersecurity governance. Hvad er CISA?
- [x] USA's føderale myndighed for cybersikkerhed og kritisk infrastruktur
- [ ] EU's agentur for cybersikkerhed, der udgiver trusselsrapporter
- [ ] Danmarks nationale myndighed for cyber- og informationssikkerhed
- [ ] En amerikansk nonprofitorganisation bag de 18 CIS-kontroller
E: CISA er Cybersecurity and Infrastructure Security Agency i USA. ENISA er EU's agentur, CFCS/SAMSIK er danske myndigheder, og CIS (Center for Internet Security) står bag CIS18.

### std-088
type: multi
level: 2
topic: CIS18
scope: module
ref: M8B
Q: Hvilke udsagn om CIS18 fra modulets sand/falsk-opgave er sande? (Vælg alle rigtige)
- [x] IG1 repræsenterer basale cybersikkerhedstiltag
- [x] IG3 retter sig mod organisationer med høje krav og komplekse trusler
- [ ] CIS18 består af 18 kontrolområder og 93 safeguards
- [ ] Kontrollerne er opdelt i fire implementeringsniveauer
E: CIS18 har 18 kontrolområder med 153 safeguards (93 er ISO 27001's foranstaltninger) og tre implementeringsgrupper: IG1, IG2 og IG3.

### std-089
type: single
level: 2
topic: ISO 27002
scope: module
ref: M8B
Q: Modulets sand/falsk-opgave påstod, at ISO 27002:2022 indeholder 99 foranstaltninger fordelt på fire temaer. Hvad er korrekt?
- [x] Der er 93 foranstaltninger fordelt på fire temaer
- [ ] Der er 99 foranstaltninger fordelt på fire temaer
- [ ] Der er 114 foranstaltninger fordelt på 14 områder
- [ ] Der er 153 foranstaltninger fordelt på 18 områder
E: ISO 27002:2022 har 93 foranstaltninger i fire temaer: organisatoriske, menneskelige, fysiske og teknologiske. 114 i 14 områder var den gamle version fra 2013, og 153 i 18 områder er CIS18.
