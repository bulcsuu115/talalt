# 🎯 PONTOS ÚTMUTATÓ - Talált Tárgyak Online Feltöltése

Minden lépést részletesen leírok. Csak kövesd sorban!

---

## 📦 RÉSZ 1: Git Telepítése (5 perc)

### Mit csinálsz? Telepíted a Git programot
### Hol? Böngészőben és telepítőben

**1.1** Nyisd meg a böngészőt (Chrome, Edge, Firefox, bármelyik)

**1.2** Írd be a címsorba:
```
https://git-scm.com/download/win
```

**1.3** Nyomd meg Enter-t

**1.4** A letöltés AUTOMATIKUSAN elindul (ha nem, kattints a nagy "Click here to download" linkre)

**1.5** Várd meg míg letölt (kb. 50 MB, 1-2 perc)

**1.6** A letöltött fájl neve valami ilyesmi: `Git-2.43.0-64-bit.exe`

**1.7** Kattints duplán a letöltött fájlra (általában a Letöltések mappában van)

**1.8** Telepítő felugrik:
- Kattints: **Next** (6-szor)
- Kattints: **Install**
- Várd meg (1-2 perc)
- Kattints: **Finish**

**1.9** FONTOS: Zárd be TELJESEN a PowerShell-t (ha nyitva van) és nyisd meg újra!

**1.10** Ellenőrzés - PowerShell-ben írd be:
```
git --version
```
Ha ezt látod: `git version 2.43.0`, akkor KÉSZ! ✅

---

## 🐙 RÉSZ 2: GitHub Fiók és Repository (10 perc)

### Mit csinálsz? Létrehozol egy GitHub fiókot és repository-t
### Hol? Böngészőben, a github.com oldalon

### 2A: GitHub Fiók (ha már van, ugorj a 2B-hez!)

**2A.1** Böngésző címsor:
```
https://github.com
```

**2A.2** Kattints jobb felül: **Sign up** (nagy zöld gomb)

**2A.3** Email cím bekérése:
- Gépeld be az email címedet (pl. `te@email.com`)
- Kattints: **Continue**

**2A.4** Jelszó bekérése:
- Gépelj be egy ERŐS jelszót (min. 15 karakter, számok, betűk)
- Példa: `TalaltTargyak2024!` (de ne ezt használd!)
- Kattints: **Continue**

**2A.5** Felhasználónév bekérése:
- Gépelj be egy felhasználónevet (pl. `janos123`)
- Kattints: **Continue**

**2A.6** Email értesítések:
- Gépeld be: `n` (nem kérsz emaileket)
- Kattints: **Continue**

**2A.7** Robot ellenőrzés:
- Megold egy puzzle-t
- Kattints: **Create account**

**2A.8** Email megerősítés:
- Menj az email fiókodba
- Keress egy emailt a GitHub-tól
- Másold ki a 6 számjegyű kódot
- Illeszd be a GitHub-on

**2A.9** Kész! Be vagy jelentkezve! ✅

### 2B: Repository Létrehozása

**2B.1** GitHub főoldalon (https://github.com) jobb felül látod a profilképed

**2B.2** Mellette van egy **+** jel (plus ikon)

**2B.3** Kattints a **+** jelre

**2B.4** Kattints: **New repository**

**2B.5** Repository név bekérése:
- Repository name mezőbe PONTOSAN gépeld: `talalt-targyak`
- (kisbetűvel, kötőjellel!)

**2B.6** Leírás (opcionális):
- Description mezőbe írd: `Iskolai talált tárgyak rendszer`

**2B.7** Public vagy Private:
- Hagyd **Public**-on (vagy válaszd Private-ot ha nem akarod hogy mások lássák)

**2B.8** FONTOS: Ne pipáld be:
- "Add a README file" - NE pipáld be!
- "Add .gitignore" - NE pipáld be!  
- "Choose a license" - NE válassz semmit!

**2B.9** Kattints lent: **Create repository** (nagy zöld gomb)

**2B.10** Új oldal töltődik be, tetején látod:
```
Quick setup — if you've done this kind of thing before
```

**2B.11** FONTOS: Gyorsan másold ki a repository URL-t!
- Látod egy szövegdobozt ezzel: `https://github.com/FELHASZNALONEVED/talalt-targyak.git`
- CSERÉLD le `FELHASZNALONEVED`-et arra amit beírtál a 2A.5 lépésben!
- Példa: ha `janos123` a felhasználóneved, akkor:
  ```
  https://github.com/janos123/talalt-targyak.git
  ```
- Másold ki ezt valahova (Jegyzettömb)! Később kell!

**2B.12** Kész! ✅ Hagyd ezt az oldalt nyitva!

---

## 💻 RÉSZ 3: Git Parancsok (5 perc)

### Mit csinálsz? Feltöltöd a kódot GitHub-ra
### Hol? PowerShell-ben

**3.1** Nyisd meg a **PowerShell**-t:
- Nyomd meg: **Windows gomb + R**
- Gépeld be: `powershell`
- Nyomd meg: **Enter**

**3.2** Menj a projekt mappájába:
- PowerShell-ben gépeld be PONTOSAN (másold át):
```
cd "d:\talált targyak"
```
- Nyomd meg **Enter**

**3.3** Ellenőrzés - gépeld be:
```
dir
```
- Nyomd meg **Enter**
- Látnod kell: `index.html`, `server.js`, `package.json` stb.
- Ha nem látod ezeket, rossz mappában vagy!

**3.4** Git inicializálás - gépeld be:
```
git init
```
- Nyomd meg **Enter**
- Látnod kell: `Initialized empty Git repository`

**3.5** Fájlok hozzáadása - gépeld be:
```
git add .
```
- Nyomd meg **Enter**
- (Ez a pont fontos! `.` = minden fájl)

**3.6** Első commit - gépeld be:
```
git commit -m "Initial commit"
```
- Nyomd meg **Enter**
- Látsz egy listát a fájlokról

**3.7** Main branch - gépeld be:
```
git branch -M main
```
- Nyomd meg **Enter**

**3.8** Remote hozzáadása - CSERÉLD le az URL-t!
- Emlékszel a 2B.11 lépésben kimásolt URL-re?
- Gépeld be, DE cseréld le a felhasználónevedet:
```
git remote add origin https://github.com/FELHASZNALONEVED/talalt-targyak.git
```
- Példa (ha `janos123` a neved):
```
git remote add origin https://github.com/janos123/talalt-targyak.git
```
- Nyomd meg **Enter**

**3.9** Push GitHub-ra - gépeld be:
```
git push -u origin main
```
- Nyomd meg **Enter**

**3.10** Felhasználónév bekérése:
- Ha kéri: gépeld be a GitHub felhasználónevedet
- Nyomd meg **Enter**

**3.11** Jelszó bekérése:
- **FONTOS**: Ne a GitHub jelszavadat írd be!
- Kell egy **Personal Access Token**!
- Ugorj a RÉSZ 3B-hez a token generálásához!

### 3B: GitHub Personal Access Token Generálás

**3B.1** Böngészőben menj:
```
https://github.com/settings/tokens
```

**3B.2** Kattints: **Generate new token** > **Generate new token (classic)**

**3B.3** Token beállítások:
- Note: írd be: `talalt-targyak-deploy`
- Expiration: válaszd: **No expiration**
- Select scopes: pipáld be: **repo** (minden almenüje is bepipálódik)

**3B.4** Scroll le, kattints: **Generate token**

**3B.5** Látod egy HOSSZÚ kódot (kezdődik `ghp_`):
- MÁSOLD KI MOST! (később nem látod újra!)
- Példa: `ghp_abc123xyz789def456ghi789jkl012mno345`

**3B.6** Menj vissza a PowerShell-hez

**3B.7** A jelszó kérésnél:
- Illeszd be a token-t (jobb klikk > Paste)
- Nyomd meg **Enter**
- (Nem látsz semmit gépelés közben, ez NORMÁLIS!)

**3B.8** Várd meg... (10-30 másodperc)

**3B.9** Ha sikerült, látsz:
```
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

**3.12** KÉSZ! ✅ A kód GitHub-on van!

**3.13** Ellenőrzés:
- Menj vissza a böngészőbe
- Frissítsd a GitHub repository oldalt (F5)
- Látnod kell a fájlokat!

---

## 🌐 RÉSZ 4: Render.com Deploy (15 perc)

### Mit csinálsz? Felteszed az alkalmazást online szerverre
### Hol? Böngészőben, a render.com oldalon

### 4A: Render Fiók

**4A.1** Böngésző címsor:
```
https://render.com
```

**4A.2** Kattints jobb felül: **Get Started for Free**

**4A.3** Kattints: **GitHub** gombra (fekete ikon)

**4A.4** GitHub kéri: **Authorize Render**
- Kattints: **Authorize render**

**4A.5** Jelszó bekérése:
- Írd be a GitHub jelszavadat
- Kattints: **Confirm**

**4A.6** Kész! Be vagy jelentkezve Render-re! ✅

### 4B: PostgreSQL Adatbázis

**4B.1** Render Dashboard-on (https://dashboard.render.com)

**4B.2** Jobb felül látod: **New +** gomb (kék)

**4B.3** Kattints: **New +**

**4B.4** Menü nyílik meg, kattints: **PostgreSQL**

**4B.5** Database beállítások:

| Mit írsz be | Hova |
|-------------|------|
| **Name** | `talalt-targyak-db` |
| **Database** | `talalt_targyak` |
| **User** | `talalt_user` |
| **Region** | **Frankfurt (EU Central)** (legördülő menü) |
| **PostgreSQL Version** | Hagyd alapon (16) |
| **Datadog API Key** | Hagyd üresen |
| **Instance Type** | **Free** (FONTOS!) |

**4B.6** Scroll le, kattints: **Create Database** (nagy kék gomb)

**4B.7** Várd meg... (1-2 perc)

**4B.8** Látod: Status: **Available** ✅

**4B.9** Scroll le az **Info** részhez

**4B.10** Keresd meg: **Internal Database URL**

**4B.11** Látod egy HOSSZÚ URL-t kezdve `postgresql://...`

**4B.12** Kattints a **Copy** gombra (másolás ikon)

**4B.13** FONTOS: Illeszd be valahova (Jegyzettömb)!

**4B.14** Példa hogy néz ki:
```
postgresql://talalt_user:abc123xyz@dpg-xyz123.frankfurt-postgres.render.com/talalt_targyak
```

**4B.15** Kész! ✅ Adatbázis létrehozva!

### 4C: Web Service

**4C.1** Menj vissza a Dashboard főoldalra:
- Kattints bal felül: **Render** logóra

**4C.2** Kattints újra: **New +** (jobb felül)

**4C.3** Kattints: **Web Service**

**4C.4** Repository kiválasztása:
- Látod: "Build and deploy from a Git repository"
- Kattints: **Next**

**4C.5** Ha kéri GitHub hozzáférést:
- Kattints: **Configure account**
- Válaszd ki: **All repositories** VAGY **Only select repositories**
- Ha select: pipáld be `talalt-targyak`
- Kattints: **Install**

**4C.6** Látod a repository listát

**4C.7** Keresd meg: `talalt-targyak`

**4C.8** Jobb oldalon kattints: **Connect**

**4C.9** Web Service beállítások:

| Mit írsz be | Hova |
|-------------|------|
| **Name** | `talalt-targyak` |
| **Region** | **Frankfurt (EU Central)** |
| **Branch** | `main` |
| **Root Directory** | Hagyd üresen |
| **Runtime** | **Node** (legördülő) |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | **Free** (FONTOS!) |

**4C.10** Scroll le az **Environment Variables** részhez

**4C.11** Kattints: **Add Environment Variable**

**4C.12** Első változó - DATABASE_URL:
- **Key**: `DATABASE_URL`
- **Value**: [illeszd be a 4B.12-ben kimásolt Database URL-t!]

**4C.13** Kattints megint: **Add Environment Variable**

**4C.14** Második változó - JWT_SECRET:
- **Key**: `JWT_SECRET`  
- **Value**: `valami-nagyon-biztonsagos-titok-123-abc-xyz-456`
  (vagy bármilyen hosszú random szöveg)

**4C.15** Kattints megint: **Add Environment Variable**

**4C.16** Harmadik változó - NODE_ENV:
- **Key**: `NODE_ENV`
- **Value**: `production`

**4C.17** Összesen 3 environment variable-nek kell lennie!

**4C.18** Scroll le a legaljára

**4C.19** Kattints: **Create Web Service** (nagy kék gomb)

**4C.20** Deployment elindul! ⏳

**4C.21** Látod felül:
- Status: **Building...** (sárga)

**4C.22** Várd meg... (5-10 perc!)

**4C.23** Deploy log-okat látod, sok szöveg fut

**4C.24** Ha sikerült, látsz:
- Status: **Live** (zöld) ✅
- "Your service is live 🎉"

**4C.25** Felül balra látod az URL-t, például:
```
https://talalt-targyak.onrender.com
```

**4C.26** Kattints az URL-re!

**4C.27** Az alkalmazás betölt! 🎉

---

## ✅ RÉSZ 5: Tesztelés (3 perc)

**5.1** Az alkalmazás betöltött, látod a bejelentkezési képernyőt

**5.2** Kattints: **Regisztráció** tab

**5.3** Töltsd ki:
- **Teljes név**: Teszt János
- **Osztály**: 12.A
- **Email cím**: teszt@iskola.hu
- **Jelszó**: jelszo123
- **Jelszó megerősítése**: jelszo123

**5.4** Kattints: **Regisztráció** gomb

**5.5** Látsz: "Sikeres regisztráció! Kérlek, jelentkezz be."

**5.6** Kattints: **Bejelentkezés** tab

**5.7** Gépeld be:
- **Email cím**: teszt@iskola.hu
- **Jelszó**: jelszo123

**5.8** Kattints: **Bejelentkezés** gomb

**5.9** MŰKÖDIK! ✅ Látod a főoldalt!

**5.10** Fejlécben látod: "Teszt János teszt@iskola.hu"

**5.11** Próbáld ki: adj hozzá egy tárgyat!

---

## 🎊 KÉSZ! GRATULÁLOK!

Az alkalmazás most már **24/7 online** fut a címen:
```
https://talalt-targyak.onrender.com
```

(vagy amilyen URL-t a Render adott)

### Admin hozzáféréshez:
1. Regisztrálj új fiókot
2. Email: `admin@iskola.hu`
3. Ezután látod az "Admin" gombot!

### Ha bármi nem működik:
1. Nézd meg a Render **Logs** tab-ot
2. Ellenőrizd az Environment Variables-t
3. Írj nekem, segítek!

---

**Szuper munka! Most bárki használhatja az iskolában! 🚀**
