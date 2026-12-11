# PlayZone

**PlayZone – sistem za rezervacijo športnih igrišč in terminov**

PlayZone je spletna aplikacija, ki uporabniku omogoča pregled športnih igrišč, iskanje po kraju in vrsti športa ter pripravo rezervacije termina. Namenjena je športnikom, rekreativcem in skupinam prijateljev.

Projekt je izdelan kot čelni del (frontend). Igrišča, rezervacije, statistika in ocene so predstavitveni primeri. Povezava z zalednim delom in podatkovno bazo v tej vaji ni zahtevana.

## 1. Problem, ki ga aplikacija rešuje

Iskanje športnega igrišča lahko zahteva pregled različnih lokacij, cen in terminov. PlayZone združuje osnovne informacije na enem mestu ter prikazuje, kako bi uporabnik poiskal igrišče in pripravil rezervacijo.

## 2. Ciljna skupina uporabnikov

- Športniki in rekreativci, ki iščejo prostor za trening ali igro.
- Skupine prijateljev, ki želijo skupaj rezervirati športni termin.
- Lastniki oziroma upravljavci športnih objektov, ki bi v nadaljnji različici urejali ponudbo igrišč in rezervacije.

## 3. Načrtovane funkcionalnosti

1. Pregled športnih igrišč.
2. Iskanje igrišč po kraju ali mestu.
3. Filtriranje po športu in najvišji ceni.
4. Izbor datuma, ure in razpoložljivosti v iskalnem obrazcu.
5. Prikaz osnovnih informacij o igrišču, lokaciji in ceni.
6. Prikaz postopka izbire termina za rezervacijo.
7. Pregled uporabnikovih vzorčnih rezervacij.
8. Ocene igrišč z zvezdicami in komentarji.
9. Administratorski pregled igrišč, uporabnikov in rezervacij.
10. Informacijski strani »O aplikaciji« in »Kontakt«.

Iskanje po kraju, športu in najvišji ceni deluje nad štirimi vzorčnimi karticami. Datum, ura in razpoložljivost so vključeni v uporabniški vmesnik, vendar v tej različici še niso povezani z evidenco prostih terminov. Prijava, registracija, rezervacija, pošiljanje kontaktnega obrazca in shranjevanje ocen so vizualni osnutki brez strežniške obdelave.

## 4. Uporabniške vloge in pravice

### Uporabnik
- registracija, prijava in odjava,
- pregled in iskanje športnih igrišč,
- izbira želenega termina,
- pregled in preklic lastnih rezervacij,
- oddaja ocene in komentarja po obisku igrišča.

### Administrator
- pregled registriranih uporabnikov,
- dodajanje, urejanje in odstranjevanje igrišč,
- pregled in upravljanje vseh rezervacij,
- pregled ocen in komentarjev.

Vloge so načrtovane. Dejanska avtentikacija in avtorizacija nista implementirani.

## 5. Osnovni načrt podatkovnega modela

### Users – uporabniki
| Polje | Opis |
|---|---|
| id | Enolični ID uporabnika |
| ime | Ime uporabnika |
| priimek | Priimek uporabnika |
| email | E-poštni naslov |
| geslo | Zgoščena vrednost gesla v prihodnji zaledni implementaciji |
| vloga | Uporabnik ali administrator |

### Courts – športna igrišča
| Polje | Opis |
|---|---|
| id | Enolični ID igrišča |
| naziv | Ime igrišča |
| sport | Vrsta športa |
| lokacija | Kraj oziroma naslov igrišča |
| cena | Cena za uro uporabe |
| opis | Kratek opis igrišča |
| slika | Pot oziroma URL slike igrišča |

### Reservations – rezervacije
| Polje | Opis |
|---|---|
| id | Enolični ID rezervacije |
| user_id | ID uporabnika, ki je ustvaril rezervacijo |
| court_id | ID izbranega igrišča |
| datum | Datum rezervacije |
| ura_zacetka | Začetek termina |
| ura_konca | Konec termina |
| status | Status rezervacije |

### Reviews – ocene in komentarji
| Polje | Opis |
|---|---|
| id | Enolični ID ocene |
| user_id | ID uporabnika, ki je oddal oceno |
| court_id | ID ocenjenega igrišča |
| ocena | Ocena od 1 do 5 |
| komentar | Besedilo komentarja |
| datum | Datum oddane ocene |

### Povezave
- En uporabnik ima lahko več rezervacij.
- Eno igrišče ima lahko več rezervacij.
- Vsaka rezervacija pripada enemu uporabniku in enemu igrišču.
- En uporabnik lahko odda več ocen.
- Vsaka ocena pripada enemu uporabniku in enemu igrišču.

Podrobnejši prikaz je v `docs/podatkovni-model.md`.

## 6. Angular komponente in hierarhija

Aplikacija uporablja samostojne (standalone) Angular komponente. Glavna postavitev je:

```text
AppComponent
├── HeaderComponent
├── RouterOutlet
│   ├── HomeComponent
│   │   ├── SearchFilterComponent
│   │   ├── CourtCardComponent (večkrat)
│   │   └── ReviewCardComponent (večkrat)
│   ├── CourtsComponent
│   │   ├── SearchFilterComponent
│   │   └── CourtCardComponent (večkrat)
│   ├── ReservationComponent
│   ├── MyReservationsComponent
│   ├── LoginComponent
│   ├── RegisterComponent
│   ├── ReviewsComponent
│   │   └── ReviewCardComponent (večkrat)
│   ├── AdminComponent
│   ├── AboutComponent
│   └── ContactComponent
└── FooterComponent
```

### Lastne komponente

| Komponenta | Namen |
|---|---|
| HeaderComponent | Glava strani in glavna navigacija |
| FooterComponent | Noga strani s povezavami in kontaktnimi podatki |
| HomeComponent | Domača stran in predstavitev aplikacije |
| CourtsComponent | Seznam predstavitvenih športnih igrišč |
| CourtCardComponent | Kartica posameznega igrišča; uporabljena na več mestih |
| SearchFilterComponent | Vnos lokacije, športa, datuma in drugih filtrov |
| ReservationComponent | Osnutek obrazca za izbiro termina |
| MyReservationsComponent | Pregled vzorčnih rezervacij uporabnika |
| LoginComponent | Vizualni osnutek prijave |
| RegisterComponent | Vizualni osnutek registracije |
| AdminComponent | Statični administratorski pregled |
| ReviewsComponent | Stran z ocenami igrišč |
| ReviewCardComponent | Kartica ocene; večkrat uporabljena |
| AboutComponent | Predstavitev aplikacije in njenega namena |
| ContactComponent | Kontaktni podatki in vizualni osnutek obrazca |

Projekt vsebuje 15 lastnih vsebinskih in skupnih komponent (poleg korenske `AppComponent`). `CourtCardComponent`, `ReviewCardComponent` in `SearchFilterComponent` so uporabljene na več mestih. Aplikacija ima deset različnih poti oziroma vsebinskih pogledov.

## 7. Uporabljene tehnologije in knjižnice

- Angular 20.2.1 – čelni del aplikacije.
- TypeScript – programski jezik komponent.
- HTML – predloge komponent.
- CSS – oblikovanje in prilagoditev zaslonom.
- Angular Router – navigacija med pogledi.
- Angular Material – uporabljeni so toolbar, card, button, form-field, input in select.
- Font Awesome za Angular – ikone so uvožene v datotekah TypeScript in prikazane s komponento `fa-icon`.
- Node.js – razvojno okolje za namestitev odvisnosti in zagon Angular projekta.

V izvorni kodi je uporabljenih več kot pet različnih Font Awesome ikon. Paketa `@fortawesome/angular-fontawesome` in `@fortawesome/free-solid-svg-icons` sta navedena v `package.json`.

## 8. Navodila za namestitev in zagon

Potrebna sta Node.js 24 LTS (ali druga podprta različica za izbrano različico Angularja) in npm.

1. Razširi ZIP datoteko.
2. V Visual Studio Code odpri notranjo mapo `PlayZone`.
3. V terminalu namesti odvisnosti:

```bash
npm install
```

4. Zaženi razvojni strežnik:

```bash
npm start
```

5. V brskalniku odpri `http://localhost:4200/`.

Za produkcijski prevod uporabi:

```bash
npm run build
```

**Opomba za Windows PowerShell:** če PowerShell blokira skripto `npm.ps1`, uporabi enakovredne ukaze `npm.cmd install`, `npm.cmd start` in `npm.cmd run build`.

## 9. Tedenski dnevnik napredka

Tedenski pregled sledi šesttedenskemu načrtu v projektni nalogi. Opisi spodaj povzemajo vsebino, ki je vključena v pripravljeni projekt. Natančne osebne datume dela in morebitne dodatne težave lahko uporabnik dopolni glede na svojo evidenco.

| Teden | Načrtovano delo | Izdelano v projektu | Težave in naslednji korak |
|---|---|---|---|
| 1. Načrtovanje projekta | Izbira ideje in imena, opis problema, ciljna skupina, funkcionalnosti, vlogi, podatkovni model, osnutki, Trello in Angular projekt. | Izbrana je bila ideja PlayZone; pripravljeni so opisi, podatkovni model, seznam komponent, osnutki zaslonov, Trello tabla in začetni Angular projekt. | Obseg je treba omejiti na frontend. Naslednji korak je bila izdelava osnovne strukture komponent. |
| 2. Osnovna struktura s komponentami | Ustvarjanje komponent, glave, noge, navigacije in glavnih pogledov. | Ustvarjen je Angular projekt 20.2.1; dodani so HeaderComponent, FooterComponent, RouterOutlet in navigacijske poti za glavne strani. | Pri lokalnem zagonu je bilo treba namestiti združljivo različico Node.js in NPM odvisnosti. Naslednji korak je bil dopolniti vsebino strani. |
| 3. Razširitev uporabniškega vmesnika | Obrazci za prijavo, registracijo in rezervacijo ter statični prikazi podatkov. | Dodani so pogledi igrišč, rezervacije, mojih rezervacij, prijave, registracije, ocen, administratorskega pregleda, informacij in kontakta. | Obrazci so namenoma vizualni osnutki, saj strežniška obdelava ni zahtevana. Naslednji korak je bila ponovna uporaba skupnih elementov. |
| 4. Dodelava komponent in oblikovanja | Ponovna uporaba komponent, enoten videz in odzivnost. | `CourtCardComponent`, `ReviewCardComponent` in `SearchFilterComponent` so uporabljene na več straneh; dodani so odzivni CSS slogi in modra barvna shema. | Podvojeno vsebino je treba prikazovati s skupnimi komponentami. Naslednji korak je bila vključitev knjižnic uporabniškega vmesnika. |
| 5. Angular Material in Font Awesome | Uporaba vsaj štirih vrst Material komponent in vsaj petih ikon prek Angular integracije. | Vključeni so Material toolbar, kartice, gumbi, vnosna polja, form-field in select; ikone so uvožene v TypeScript in prikazane z `fa-icon`. | Odpravljeno je bilo opozorilo o neuporabljenem `FaIconComponent` v `CourtsComponent`. Naslednji korak je bil končni prevod in pregled. |
| 6. Zaključek, testiranje in oddaja | Preverjanje prevoda, prikaza, dokumentacije, Trella in priprava oddaje. | Na uporabnikovem računalniku se je `npm.cmd run build` uspešno zaključil; po popravku `tsconfig.json` je VS Code prikazal, da v delovnem prostoru ni zaznanih težav. | Pred oddajo je treba še narediti lastne posnetke zaslona, posodobiti Trello in objaviti GitHub repozitorij. Nato se odda zahtevane datoteke v Moodle. |

## 10. Funkcionalnosti, ki niso implementirane

V tej vaji ni zahtevana izdelava Node.js strežnika, podatkovne baze, REST API-ja, dejanske prijave in registracije, avtorizacije, shranjevanja podatkov na strežnik ali popolne poslovne logike. Te funkcionalnosti so načrtovane za nadaljnji razvoj.

V tej različici se zato uporabljajo predstavitveni podatki. Prijavni in registracijski obrazci, rezervacije, administratorski pregled, kontaktni obrazec in ocene niso povezani s strežnikom.

## 11. Nadaljnji razvoj

V naslednji fazi bi bilo mogoče dodati zaledni del v Node.js, podatkovno bazo, API za prikaz dejanskih igrišč in prostih terminov, uporabniške račune z vlogami, shranjevanje rezervacij ter ocenjevanje po opravljenem terminu.
