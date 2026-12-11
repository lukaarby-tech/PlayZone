# PlayZone – osnovni podatkovni model

```text
USERS
- id (PK)
- ime
- priimek
- email
- geslo
- vloga

COURTS
- id (PK)
- naziv
- sport
- lokacija
- cena
- opis
- slika

RESERVATIONS
- id (PK)
- user_id (FK -> USERS.id)
- court_id (FK -> COURTS.id)
- datum
- ura_zacetka
- ura_konca
- status

REVIEWS
- id (PK)
- user_id (FK -> USERS.id)
- court_id (FK -> COURTS.id)
- ocena
- komentar
- datum
```

Povezave:
- USERS 1:N RESERVATIONS
- COURTS 1:N RESERVATIONS
- USERS 1:N REVIEWS
- COURTS 1:N REVIEWS

To je načrt podatkov za prihodnjo zaledno implementacijo. Podatkovna baza v tej vaji ni izdelana.
