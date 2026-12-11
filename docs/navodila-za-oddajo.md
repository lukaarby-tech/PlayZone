# PlayZone – končna navodila za oddajo

## Kaj je pripravljeno v mapi projekta

- Angular izvorna koda v `src/`.
- Nastavitve projekta: `angular.json`, `tsconfig.json`, `tsconfig.app.json`.
- Odvisnosti: `package.json`.
- Glavna dokumentacija: `README.md`.
- Načrt dela za Trello: `docs/nacrt-dela.md`.
- Osnovni podatkovni model: `docs/podatkovni-model.md`.
- Vizualni osnutki zaslonov: `docs/osnutki-zaslonov.html`.

## 1. Priprava na računalniku

1. Razširi ZIP datoteko v svojo mapo.
2. V Visual Studio Code odpri mapo `PlayZone`.
3. Odpri terminal in zaženi `npm install`.
4. Zaženi `npm start`.
5. V brskalniku odpri `http://localhost:4200/`.
6. Preizkusi povezave v meniju, iskanje po kraju in športu, ter preglej vse poglede.
7. Za preverjanje produkcijskega prevoda zaženi `npm run build`.

Po `npm install` se ustvari `package-lock.json`. Datoteko obdrži v projektu in jo dodaj v Git.

## 2. GitHub – zahtevana povezava do izvorne kode

Navodila naloge zahtevajo povezavo do dostopnega Git repozitorija. Repozitorij je treba ustvariti v tvojem GitHub računu:

1. Na GitHubu ustvari nov prazen repozitorij z imenom `PlayZone`.
2. V terminalu, odprtem v mapi projekta, zaženi:

```bash
git init
git add .
git commit -m "Prva različica PlayZone"
git branch -M main
git remote add origin https://github.com/TVOJE-UPORABNISKO-IME/PlayZone.git
git push -u origin main
```

3. V ukazu za `remote add` zamenjaj `TVOJE-UPORABNISKO-IME` s svojim GitHub uporabniškim imenom.
4. Odpri repozitorij v brskalniku in preveri, da so datoteke vidne.
5. Kopiraj povezavo repozitorija za oddajo v Moodle.

Repozitorij naj bo dostopen učitelju. Če je zaseben, moraš učitelju urediti dostop.

## 3. Posnetki zaslona končnega vmesnika

Po uspešnem zagonu naredi svoje posnetke zaslona iz brskalnika:

- domača stran,
- seznam športnih igrišč z rezultati iskanja,
- obrazec za rezervacijo,
- moje rezervacije,
- prijava ali registracija,
- administratorski pregled.

Posnetki morajo prikazovati dejansko delujočo lokalno Angular aplikacijo. Priloženi `docs/osnutki-zaslonov.html` je oblikovni osnutek, ne nadomestilo za končne posnetke zaslona.

## 4. Trello

Uporabi že ustvarjeno tablo `PlayZone – Načrt projekta`. Na podlagi `docs/nacrt-dela.md`:

- preveri, ali so kartice še v ustreznem seznamu,
- dodaj opis vsaki nalogi,
- nastavi roke,
- označi dejansko stanje (`načrtovano`, `v delu` ali `zaključeno`),
- shrani povezavo do table ali naredi posnetek zaslona.

Trello table ta paket ne spreminja samodejno, ker je povezana s tvojim osebnim računom.

## 5. Kaj oddati v Moodle

V skladu z navodili naloge oddaj:

1. povezavo do GitHub repozitorija z izvorno kodo Angular projekta,
2. datoteko `README.md`,
3. osnutke zaslonov (`docs/osnutki-zaslonov.html` ali posnetke izvoženih osnutkov),
4. načrt dela oziroma povezavo ali posnetke zaslona iz Trella,
5. posnetke zaslona končnega uporabniškega vmesnika.

ZIP arhiv lahko dodaš kot dodatno kopijo, če Moodle omogoča dodatno prilogo oziroma če učitelj to želi. V ZIP ne dodajaj mape `node_modules`.

## 6. Pred oddajo obvezno preveri

- `npm install` se zaključi brez napak.
- `npm run build` se zaključi brez napak.
- Aplikacija se odpre na `http://localhost:4200/`.
- Povezave v glavi in nogi odpirajo ustrezne strani.
- Iskanje po lokaciji in športu prikaže ustrezne vzorčne kartice.
- Strani so berljive tudi na ozkem zaslonu.
- Posnetki zaslona in Trello prikazujejo dejansko stanje projekta.

Če se pri namestitvi ali prevodu pojavi napaka, je pred oddajo ne prezri – odpravi jo in ponovno zaženi preverjanje.
