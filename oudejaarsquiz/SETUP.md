# Oudejaarsquiz online zetten (GitHub Pages + Firebase)

## 1. Firebase (eenmalig, ±10 min)
1. Maak een project op console.firebase.google.com (Analytics mag uit).
2. Build > **Firestore Database** > Database maken > Productiemodus > Europese locatie.
3. Tabblad **Regels** (Rules): vervang alles door de inhoud van `firestore.rules` > Publiceren.
4. Build > **Authentication** > Aan de slag > Aanmeldmethode > **Anoniem** aanzetten.
   Tabblad **Instellingen** > *Geautoriseerde domeinen* > Domein toevoegen: `JOUWNAAM.github.io`.
5. Firestore > Gegevens > Verzameling starten: ID `secret`, document-ID `pin`, veld `pin` (string) = jouw quizmaster-pincode.
6. Projectinstellingen (tandwiel) > Uw apps > webapp (`</>`) > kopieer `firebaseConfig` naar `firebase-config.js`.

## 2. Op GitHub zetten
Zet de map `oudejaarsquiz` in je repository en zet in Settings > Pages de branch aan.
De quiz staat dan op `https://JOUWNAAM.github.io/REPO/oudejaarsquiz/`.

## 3. Quizmaster zijn
Open de link op je laptop, klik rechtsonder op het vage woord **Quizmaster** en vul je pincode in
(of open eenmalig `...oudejaarsquiz/?pin=JOUWPIN`). Open daarna in een tweede venster dezelfde link voor de beamer.
Het QR-scherm gebruikt automatisch de juiste link.

## 4. Vooraf
- Klik op "Nieuwe quiz (alles leeg, ook teams)".
- Doe een generale repetitie met je eigen telefoon.

## Update: koppelcode, aanwezigheid en antwoorden-log

Deze versie gebruikt drie nieuwe verzamelingen (`pres`, `codes`, `links`). Publiceer daarom **eenmalig** de nieuwe regels:
Firebase-console > Firestore Database > tabblad **Regels** > plak de inhoud van `firestore.rules` > **Publiceren**.
Doe dit voordat je de quiz gebruikt, anders werken koppelcode en groen/rood niet.
