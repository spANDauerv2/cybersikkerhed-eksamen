# Sand/falsk-udsagn

Hvert spørgsmål er et udsagn (Q:) og svaret "A: sand" eller "A: falsk". På sitet vises svarmulighederne
altid som "Sand" og "Falsk" i den rækkefølge. Udsagnene er generelle og følger de samme regler som de øvrige
eksamensspørgsmål. Omkring halvdelen er sande, og ord som "altid/kun/alle" bruges både i sande og falske
udsagn, så de ikke afslører svaret.

@type: tf

// ---------- Grundbegreber ----------

### sf-001
area: grundbegreber
topic: CIA
Q: Fortrolighed handler om, at kun de personer, der har ret til det, kan se informationen.
A: sand
E: Fortrolighed (confidentiality) betyder, at information kun er tilgængelig for dem, der er autoriseret til at se den. Det er det første af de tre mål i CIA-triaden.

### sf-002
area: grundbegreber
topic: CIA
Q: Integritet handler om, at systemer og data er til rådighed, når der er brug for dem.
A: falsk
E: Det beskriver tilgængelighed. Integritet handler om, at data er korrekte og fuldstændige og ikke er ændret uautoriseret.

### sf-003
area: grundbegreber
topic: Adgangsstyring
Q: Autentifikation bekræfter, hvem en bruger er, mens autorisation afgør, hvad brugeren må.
A: sand
E: Først bekræftes identiteten (autentifikation, fx med adgangskode og MFA). Derefter afgøres, hvilke data og funktioner brugeren har ret til (autorisation).

### sf-004
area: grundbegreber
topic: MFA
Q: En adgangskode kombineret med en PIN-kode er multifaktorautentifikation.
A: falsk
E: Begge er "noget du ved", altså samme faktor. MFA kræver mindst to forskellige faktorer, fx noget du ved og noget du har (en telefon eller en nøgle).

### sf-005
area: grundbegreber
topic: Cybersikkerhed
Q: Cybersikkerhed handler også om mennesker og processer og ikke kun om teknik.
A: sand
E: Mange hændelser starter med menneskelige fejl eller svage processer. Derfor arbejder man med mennesker, processer og teknologi samlet.

### sf-006
area: grundbegreber
topic: Least privilege
Q: Least privilege betyder, at medarbejderne får de samme rettigheder, så de kan dække for hinanden.
A: falsk
E: Least privilege betyder, at hver bruger kun får de rettigheder, der er nødvendige for at løse sine opgaver. Det begrænser skaden, hvis en konto misbruges.

// ---------- Forretningsforståelse og BMC ----------

### sf-008
area: forretningsmodel
topic: BMC
Q: Bliver en vigtig nøgleressource som et IT-system ramt af et angreb, kan det true virksomhedens værditilbud.
A: sand
E: Nøgleressourcerne er det, virksomheden skal bruge for at levere sit værditilbud. Derfor er de oplagte at beskytte.

### sf-009
area: forretningsmodel
topic: BMC
Q: En Business Model Canvas udfyldes én gang og bør derefter ikke ændres.
A: falsk
E: En BMC er et arbejdsredskab, der justeres, når forretningen, markedet eller trusselsbilledet ændrer sig, og den udvikles typisk over flere omgange.

### sf-010
area: forretningsmodel
topic: BMC
Q: Indtægtsstrømme beskriver, hvordan virksomheden tjener penge på sit værditilbud.
A: sand
E: Indtægtsstrømme viser fx, om kunderne betaler pr. køb eller via abonnement. Et angreb på betalingssystemet kan derfor ramme indtægterne direkte.

### sf-013
area: procesanalyse
topic: Kerneprocesser
Q: En kerneproces er en proces, der kun understøtter andre processer, fx kantinedrift.
A: falsk
E: En kerneproces skaber direkte værdi for kunden og er afgørende for forretningen. Processer som kantinedrift er støtteprocesser.

### sf-014
area: procesanalyse
topic: Swimlane
Q: Et swimlanediagram viser, hvilken aktør der udfører hvilke aktiviteter i en proces.
A: sand
E: Hver aktør har sin egen bane. Det gør det let at se, hvor opgaver og data skifter hænder, og dér opstår ofte sikkerhedsrisici.

### sf-015
area: procesanalyse
topic: Procesøkonomi
Q: Faste omkostninger stiger i takt med, hvor meget virksomheden sælger.
A: falsk
E: Det gælder de variable omkostninger. Faste omkostninger, fx husleje og abonnementer, er de samme, uanset hvor meget der sælges.

### sf-016
area: procesanalyse
topic: Procesøkonomi
Q: Break-even er det punkt, hvor indtægterne præcis dækker de samlede omkostninger.
A: sand
E: Ved break-even giver virksomheden hverken overskud eller underskud. Stiger de faste omkostninger, skal der sælges mere for at nå dertil.

// ---------- Organisation ----------

### sf-017
area: organisation
topic: Organisationsstruktur
Q: I en flad organisation er der få ledelseslag mellem topledelsen og medarbejderne.
A: sand
E: Flade organisationer har korte beslutningsveje, men ansvaret kan blive uklart, hvis det ikke er beskrevet tydeligt.

### sf-021
area: organisation
topic: Centralisering
Q: Decentralisering betyder, at beslutningerne samles hos topledelsen.
A: falsk
E: Det er centralisering. Ved decentralisering uddelegeres beslutningskompetencen længere ned i organisationen, og det kræver klare fælles rammer for sikkerheden.

// ---------- Økonomi ----------

### sf-023
area: oekonomi
topic: ROSI
Q: En negativ ROSI betyder, at sikkerhedstiltaget tjener sig hjem.
A: falsk
E: En negativ ROSI betyder, at tiltaget koster mere, end det sparer. Det kan stadig være fornuftigt, fx hvis loven kræver det, men det kan ikke begrundes økonomisk alene.

### sf-024
area: oekonomi
topic: Omkostninger
Q: Tabt omdømme og tabte kunder er eksempler på direkte omkostninger ved en sikkerhedshændelse.
A: falsk
E: Det er indirekte omkostninger, som viser sig senere. Direkte omkostninger er fx konsulenter, nyt udstyr og overarbejde under selve hændelsen.

### sf-025
area: oekonomi
topic: Businesscase
Q: En businesscase for cybersikkerhed skal først og fremmest overbevise IT-afdelingen.
A: falsk
E: Målgruppen er ledelsen, som skal træffe beslutningen og afsætte pengene. Derfor skal businesscasen tale forretningens sprog.

### sf-026
area: oekonomi
topic: Businesscase
Q: Et sikkerhedstiltag kan være fornuftigt, selvom det ikke kan betale sig rent økonomisk.
A: sand
E: Tiltag kan være nødvendige af andre grunde, fx lovkrav, krav fra kunder eller hensyn til liv og helbred.

// ---------- Roller og ansvar ----------

### sf-027
area: roller
topic: Ledelsens ansvar
Q: Når en virksomhed har ansat en CISO, er ledelsen ikke længere ansvarlig for sikkerheden.
A: falsk
E: Ledelsen har altid det overordnede ansvar. CISO'en rådgiver, koordinerer og driver arbejdet, men ansvaret kan ikke uddelegeres væk.

### sf-031
area: roller
topic: Funktionsadskillelse
Q: Funktionsadskillelse betyder, at den samme person både bør bestille, godkende og betale en faktura.
A: falsk
E: Det er det modsatte: kritiske opgaver deles mellem flere personer, så én person ikke alene kan begå og skjule fejl eller svindel.

// ---------- Lovgivning ----------

### sf-032
area: lovgivning
topic: NIS2
Q: NIS2 er et EU-direktiv, som skal gennemføres i dansk lov, før det gælder i Danmark.
A: sand
E: Et direktiv fastsætter mål, som hvert land selv skal skrive ind i national lovgivning. En forordning som GDPR gælder derimod direkte.

### sf-033
area: lovgivning
topic: GDPR
Q: GDPR gælder kun for virksomheder med mere end 250 ansatte.
A: falsk
E: GDPR gælder for alle, der behandler personoplysninger, uanset størrelse. Nogle få pligter afhænger af størrelse og risiko, men reglerne gælder for alle.

### sf-035
area: lovgivning
topic: GDPR
Q: Samtykke er det eneste lovlige grundlag for at behandle personoplysninger efter GDPR.
A: falsk
E: Samtykke er kun ét af flere behandlingsgrundlag. Andre er fx kontrakt, retlig forpligtelse og legitime interesser.

### sf-036
area: lovgivning
topic: GDPR
Q: Behandler en ekstern leverandør personoplysninger på virksomhedens vegne, skal der være en databehandleraftale.
A: sand
E: Databehandleraftalen fastlægger, hvad leverandøren må gøre med oplysningerne, og hvilke sikkerhedskrav der gælder. Virksomheden er stadig dataansvarlig.

### sf-037
area: lovgivning
topic: DORA
Q: DORA gælder for alle virksomheder i EU uanset branche.
A: falsk
E: DORA retter sig mod den finansielle sektor, fx banker, forsikringsselskaber og deres kritiske IT-leverandører.

### sf-038
area: lovgivning
topic: GDPR
Q: Dataminimering betyder, at man kun indsamler de personoplysninger, der er nødvendige til formålet.
A: sand
E: Dataminimering er et af de grundlæggende principper i GDPR. Færre oplysninger betyder også mindre skade ved et eventuelt brud.

// ---------- Strategi ----------

### sf-039
area: strategi
topic: Strategi
Q: Cybersikkerhedsstrategien bør hænge tæt sammen med forretningsstrategien.
A: sand
E: Sikkerheden skal understøtte forretningens mål. En strategi, der ikke er koblet til forretningen, risikerer at beskytte de forkerte ting.

### sf-040
area: strategi
topic: Strategi
Q: Det er IT-afdelingen, der bør eje virksomhedens sikkerhedsstrategi.
A: falsk
E: Strategien skal forankres i topledelsen, som prioriterer ressourcerne og ejer risiciene. IT bidrager med viden, men kan ikke eje strategien alene.

### sf-041
area: strategi
topic: Aktiver
Q: Et overblik over virksomhedens aktiver er en forudsætning for at kunne beskytte dem.
A: sand
E: Man kan ikke beskytte det, man ikke ved, man har. Derfor starter sikkerhedsarbejdet ofte med en oversigt over systemer, data og ejere.

### sf-042
area: strategi
topic: SWOT
Q: En SWOT-analyse beskriver kun virksomhedens interne forhold.
A: falsk
E: Styrker og svagheder er interne forhold, mens muligheder og trusler er eksterne forhold i omgivelserne.

### sf-044
area: standarder
topic: ISO 27001
Q: Man kan kun blive certificeret efter ISO 27001 og ikke efter ISO 27002.
A: sand
E: ISO 27001 stiller krav til ledelsessystemet og kan certificeres. ISO 27002 er en vejledning i de enkelte foranstaltninger og kan ikke certificeres.

### sf-045
area: standarder
topic: NIST CSF
Q: NIST CSF er en standard, som virksomheder kan blive certificeret efter.
A: falsk
E: NIST CSF er et gratis rammeværk og best practice. Det beskriver mål, men man kan ikke certificeres efter det.

### sf-047
area: standarder
topic: Politik
Q: En informationssikkerhedspolitik kan skrives af IT-afdelingen og behøver ikke at blive godkendt af ledelsen.
A: falsk
E: Politikken skal godkendes af ledelsen. Det viser, at ledelsen står bag, og giver politikken autoritet i hele organisationen.

### sf-048
area: standarder
topic: Politik
Q: En politik beskriver, hvad organisationen vil, mens procedurer beskriver, hvordan det gøres i praksis.
A: sand
E: Politikken er det overordnede "hvad og hvorfor". Procedurer og retningslinjer er det konkrete "hvordan", og de kan ændres oftere.

// ---------- Risikostyring ----------

### sf-049
area: risikostyring
topic: Risiko
Q: En risiko vurderes typisk ud fra sandsynlighed og konsekvens.
A: sand
E: Risikoen er kombinationen af, hvor sandsynligt en hændelse er, og hvor stor konsekvensen vil være. Det bruges fx i en risikomatrix.

### sf-050
area: risikostyring
topic: Risikohåndtering
Q: Accepterer man en risiko, er risikoen dermed fjernet.
A: falsk
E: Ved risikoaccept beslutter ledelsen bevidst at leve med risikoen. Risikoen er der stadig, og den bør følges op med jævne mellemrum.

### sf-051
area: risikostyring
topic: Risikohåndtering
Q: At tegne en cyberforsikring er et eksempel på risikooverførsel.
A: sand
E: En del af den økonomiske konsekvens overføres til forsikringsselskabet. Selve hændelsen kan stadig ske, og ansvaret bliver i virksomheden.

### sf-052
area: risikostyring
topic: Risikovurdering
Q: En risikovurdering laves, når et nyt system indføres, og behøver derefter ikke at blive gentaget.
A: falsk
E: Trusler, sårbarheder og organisationen ændrer sig. Derfor gentages risikovurderingen løbende, og risikostyring er en iterativ proces.

### sf-053
area: risikostyring
topic: Sårbarhed
Q: En sårbarhed er en person eller gruppe, der ønsker at skade organisationen.
A: falsk
E: Det beskriver en trussel (trusselsaktør). En sårbarhed er en svaghed, fx et uopdateret system, som en trussel kan udnytte.

### sf-054
area: risikostyring
topic: Analysemetoder
Q: En kvalitativ risikoanalyse bygger på præcise beløb i kroner og øre.
A: falsk
E: Det gælder en kvantitativ analyse. En kvalitativ analyse bruger skalaer som lav, middel og høj og er hurtigere, men mere subjektiv.

// ---------- Leverandørstyring ----------

### sf-055
area: leverandoerer
topic: Ansvar
Q: Virksomheden har stadig ansvaret for sine data, selvom driften er outsourcet til en leverandør.
A: sand
E: Opgaven kan outsources, men ansvaret kan ikke. Derfor skal virksomheden stille krav til leverandøren og følge op på dem.

### sf-056
area: leverandoerer
topic: Indkøb
Q: Sikkerhedskrav til en leverandør bør først stilles, når kontrakten er underskrevet.
A: falsk
E: Kravene skal med allerede i udbuddet og kontrakten. Efter underskriften er det svært og dyrt at få dem igennem.

### sf-057
area: leverandoerer
topic: Opfølgning
Q: Leverandørstyring bør fortsætte i hele samarbejdet og ikke kun ved indkøbet.
A: sand
E: Leverandøren og trusselsbilledet ændrer sig. Derfor følger man løbende op, fx med rapporter, audits og møder, og planlægger også afslutningen af samarbejdet.

### sf-058
area: leverandoerer
topic: Certificering
Q: Er en leverandør ISO 27001-certificeret, behøver kunden ikke at vurdere leverandørens sikkerhed.
A: falsk
E: En certificering viser, at der er et ledelsessystem, men ikke at det dækker netop de ydelser og risici, kunden har brug for. Kunden skal stadig vurdere det.

### sf-059
area: leverandoerer
topic: Forsyningskæden
Q: Et angreb på en leverandør kan ramme mange af leverandørens kunder på én gang.
A: sand
E: Det kaldes et forsyningskædeangreb (supply chain-angreb). Angriberen udnytter, at mange kunder stoler på den samme leverandør og dens opdateringer.

// ---------- Beredskab ----------

### sf-062
area: beredskab
topic: Beredskabsplan
Q: En beredskabsplan bør testes jævnligt, fx med øvelser.
A: sand
E: Først ved en test opdager man fejl og mangler i planen. Øvelser gør også medarbejderne trygge ved deres roller i en krise.

### sf-063
area: beredskab
topic: BIA
Q: En BIA handler primært om at finde tekniske sårbarheder i IT-systemerne.
A: falsk
E: En BIA (konsekvensanalyse) vurderer, hvilke konsekvenser et nedbrud af de forskellige processer vil få for forretningen, og hvor hurtigt de skal være tilbage.

### sf-064
area: beredskab
topic: Backup
Q: En backup, der ligger på samme netværk som systemerne, kan blive ramt af det samme ransomware-angreb.
A: sand
E: Derfor bør mindst én kopi være adskilt fra netværket (offline eller uforanderlig), så den kan bruges til at gendanne data efter et angreb.

### sf-066
area: adfaerd
topic: Adfærdsdesign
Q: Adfærdsdesign handler om at gøre den sikre handling til den nemme handling.
A: sand
E: I stedet for kun at informere ændrer man rammerne, så den sikre adfærd bliver det naturlige valg, fx med standardindstillinger og påmindelser på det rigtige tidspunkt.

### sf-067
area: adfaerd
topic: Adfærdsdesign
Q: Mere information er den mest effektive måde at ændre medarbejdernes sikkerhedsadfærd på.
A: falsk
E: Viden alene ændrer sjældent vaner. Motivation, muligheder og de rammer, der gør det let at gøre det rigtige, betyder mindst lige så meget.

### sf-068
area: adfaerd
topic: Awareness
Q: Awareness-træning virker bedst, når den gentages løbende frem for at være et engangskursus.
A: sand
E: Viden og vaner glemmes, og trusselsbilledet ændrer sig. Korte, gentagne aktiviteter holder sikkerheden i tankerne.

### sf-069
area: adfaerd
topic: Adfærd
Q: Medarbejdere, der omgår sikkerhedsregler, gør det oftest af ond vilje.
A: falsk
E: De fleste omgår regler, fordi de er besværlige eller står i vejen for arbejdet. Derfor bør man undersøge årsagen frem for kun at straffe.

### sf-070
area: adfaerd
topic: Sikkerhedskultur
Q: Ledelsens egen adfærd påvirker, hvordan medarbejderne forholder sig til sikkerhed.
A: sand
E: Ledelsen er rollemodel. Omgår ledere selv reglerne, signalerer det, at sikkerhed ikke er vigtig, og kulturen følger efter.

// ---------- Trusler og angreb ----------

### sf-071
area: trusler
topic: Social engineering
Q: Phishing er en form for social engineering.
A: sand
E: Phishing manipulerer modtageren til at klikke, give oplysninger eller betale ved at udnytte tillid, nysgerrighed eller tidspres.

### sf-072
area: trusler
topic: DDoS
Q: Et DDoS-angreb rammer primært fortroligheden af virksomhedens data.
A: falsk
E: Et DDoS-angreb overbelaster systemer, så de ikke kan bruges. Det rammer derfor primært tilgængeligheden.

### sf-073
area: trusler
topic: Ransomware
Q: Ved et ransomware-angreb krypterer angriberen data og kræver løsepenge for at låse dem op.
A: sand
E: Mange angribere kopierer også data først og truer med at offentliggøre dem. Derfor hjælper backup ikke mod hele skaden.

### sf-074
area: trusler
topic: Trusselsaktører
Q: Statssponsorerede angribere er oftest drevet af hurtig økonomisk gevinst.
A: falsk
E: Statssponsorerede angribere er typisk drevet af spionage, sabotage eller politiske mål. Det er cyberkriminelle, der primært er økonomisk motiverede.

### sf-075
area: trusler
topic: Insidere
Q: En intern trussel kan både komme fra en ondsindet og en uagtsom medarbejder.
A: sand
E: Insidere kan skade med vilje, men langt oftere sker det ved en fejl, fx en mail til den forkerte modtager eller et klik på et phishinglink.

### sf-076
area: trusler
topic: Phishing
Q: Spear phishing sendes bredt ud til så mange modtagere som muligt.
A: falsk
E: Spear phishing er målrettet en bestemt person eller organisation og bruger personlige detaljer, så den virker troværdig.

// ---------- Modenhed ----------

### sf-077
area: modenhed
topic: Modenhedsanalyse
Q: En modenhedsanalyse viser, hvor organisationen står i dag, og hvad der skal til for at nå det ønskede niveau.
A: sand
E: Analysen giver et billede af det nuværende niveau og et grundlag for at prioritere de næste skridt mod målet.

### sf-078
area: modenhed
topic: Målniveau
Q: Det højeste modenhedsniveau er det rigtige mål for alle organisationer.
A: falsk
E: Det rette niveau afhænger af organisationens risici, krav og ressourcer. For mange er et mellemhøjt niveau det fornuftige mål.

### sf-079
area: modenhed
topic: Gap-analyse
Q: En gap-analyse sammenligner det nuværende niveau med det ønskede niveau.
A: sand
E: Forskellen (gabet) viser, hvad der mangler. Det bruges til at lave en handlingsplan med prioriterede tiltag.

### sf-080
area: modenhed
topic: Modenhedsanalyse
Q: En modenhedsanalyse er en engangsøvelse, der ikke behøver at blive gentaget.
A: falsk
E: Analysen gentages med jævne mellemrum for at følge udviklingen og se, om tiltagene virker, fordi både organisationen og truslerne ændrer sig.

### sf-081
area: modenhed
topic: Selvvurdering
Q: En selvvurdering af modenhed bør understøttes af dokumentation, fordi man ellers let overvurderer sig selv.
A: sand
E: Selvvurderinger er hurtige, men subjektive. Dokumentation eller en ekstern gennemgang gør resultatet mere troværdigt.

// ---------- Projekter og forandringsledelse ----------

### sf-082
area: projekter
topic: Vandfaldsmodellen
Q: I vandfaldsmodellen testes løsningen løbende fra første dag i projektet.
A: falsk
E: I vandfaldsmodellen gennemføres faserne efter hinanden, og testen ligger sent i forløbet. Derfor opdages fejl og nye behov ofte sent.

### sf-085
area: projekter
topic: Sikkerhed i projekter
Q: Sikkerhed bør indtænkes fra starten af et projekt, fx i kravspecifikationen.
A: sand
E: Det er billigere og bedre at bygge sikkerheden ind fra begyndelsen end at lappe på den bagefter, når løsningen er færdig.

### sf-086
area: projekter
topic: Forandringsledelse
Q: Modstand mod forandringer er en naturlig reaktion, som ledelsen bør tage alvorligt.
A: sand
E: Modstand er ofte et udtryk for usikkerhed eller gode indvendinger. Inddragelse og kommunikation om hvorfor hjælper med at mindske den.

### sf-087
area: projekter
topic: Projekt og drift
Q: Et projekt er en løbende opgave uden en fast slutdato.
A: falsk
E: Et projekt er en midlertidig indsats med et bestemt mål og en slutdato. Løbende opgaver uden slutdato er drift.
