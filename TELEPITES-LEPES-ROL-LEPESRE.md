# 🚀 Talált Tárgyak - Deployment Lépésről-Lépésre

## ✅ KÉSZ (Már megcsináltam)

- [x] Git repository inicializálása
- [x] Első commit létrehozása
- [x] Server kód PostgreSQL-lel
- [x] Deployment konfiguráció

---

## 📋 NEKED KELL (3 egyszerű lépés)

### LÉPÉS 1: GitHub Fiók és Repository 🐙

#### 1.1 GitHub Fiók (ha nincs)
1. Menj ide: **https://github.com**
2. Kattints: **Sign up**
3. Add meg az email címedet, jelszót, felhasználónevet
4. Erősítsd meg az email címedet

#### 1.2 Repository Létrehozása
1. A GitHub-on kattints a **+** jel > **New repository**
2. Repository name: `talalt-targyak`
3. **Public** vagy **Private** (mindegy)
4. **NE** pipáld be: "Initialize with README" (már van)
5. Kattints: **Create repository**

#### 1.3 Repository Feltöltése
GitHub megmutat egy oldalt parancsokkal. Futtasd ezeket PowerShell-ben a projekt mappájában:

```bash
git remote add origin https://github.com/FELHASZNALONEVED/talalt-targyak.git
git branch -M main
git push -u origin main
```

⚠️ Cseréld le `FELHASZNALONEVED`-et a GitHub felhasználónevedre!

Példa: ha a felhasználóneved `janos123`:
```bash
git remote add origin https://github.com/janos123/talalt-targyak.git
```

---

### LÉPÉS 2: Render.com Fiók 🌐

#### 2.1 Regisztráció
1. Menj ide: **https://render.com**
2. Kattints: **Get Started for Free**
3. Válaszd: **Sign in with GitHub**
4. Engedélyezd a Render hozzáférést

👉 Most már be vagy jelentkezve a Render Dashboard-ra!

---

### LÉPÉS 3: PostgreSQL Adatbázis Létrehozása 🗄️

#### 3.1 Database Létrehozás
1. Render Dashboard-on kattints: **New +** (jobb felül)
2. Válaszd: **PostgreSQL**
3. Töltsd ki:
   - **Name**: `talalt-targyak-db`
   - **Database**: `talalt_targyak`
   - **User**: `talalt_user`
   - **Region**: **Frankfurt (EU Central)**
   - **PostgreSQL Version**: 16 (vagy legújabb)
   - **Datadog API Key**: üresen hagyva
   - **Instance Type**: **Free**
4. Kattints: **Create Database**

⏳ Várj ~2 percet míg létrejön...

#### 3.2 Database URL Kimásolása
1. Az adatbázis oldalon görges le az **Info** szekcióhoz
2. Keresd meg: **Internal Database URL**
3. Kattints a **Copy** gombra (vágólapra másolja)

📋 Valahova mentsd el ideiglenesen (Notepad), később kell!

Példa URL:
```
postgresql://talalt_user:abc123xyz@dpg-xyz.frankfurt-postgres.render.com/talalt_targyak
```

---

### LÉPÉS 4: Web Service Létrehozása 🚀

#### 4.1 Web Service
1. Kattints újra: **New +** > **Web Service**
2. Válaszd: **Build and deploy from a Git repository**
3. Kattints: **Next**

#### 4.2 GitHub Repo Csatlakoztatása
1. Ha kéri, engedélyezd a Render-nek, hogy lássa a repository-kat
2. Keresd meg: `talalt-targyak`
3. Kattints: **Connect**

#### 4.3 Konfiguráció
Töltsd ki:
- **Name**: `talalt-targyak`
- **Region**: **Frankfurt (EU Central)**
- **Branch**: `main`
- **Root Directory**: üresen hagyva
- **Runtime**: **Node**
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: **Free**

#### 4.4 Environment Variables (FONTOS!)
Scroll le az **Environment Variables** szekcióhoz.

Kattints: **Add Environment Variable** és add hozzá MINDHÁROM-at:

**1. DATABASE_URL**
- Key: `DATABASE_URL`
- Value: [illeszd be az Internal Database URL-t amit kimásoltál a 3.2 lépésben]

**2. JWT_SECRET**
- Key: `JWT_SECRET`
- Value: `valami-nagyon-biztonsagos-titok-123-abc-xyz`
  (Vagy bármilyen random string, legalább 20 karakter)

**3. NODE_ENV**
- Key: `NODE_ENV`
- Value: `production`

#### 4.5 Deploy!
1. Kattints lent: **Create Web Service**
2. ⏳ Várj 5-10 percet...
3. A status "Live" lesz amikor kész! ✅

---

## 🎉 KÉSZ!

Az alkalmazás URL-je a Render Dashboard-on látható, valami ilyesmi:
```
https://talalt-targyak.onrender.com
```

Nyisd meg böngészőben és:
1. **Regisztrálj** egy fiókot
2. **Jelentkezz be**
3. **Próbáld ki!**

**Admin fiókhoz:** regisztrálj `admin@iskola.hu` email címmel

---

## 🔄 Frissítések Későn

Ha módosítasz valamit a kódon:
```bash
git add .
git commit -m "valamit módosítottam"
git push
```

Render **automatikusan** újra deployolja! 🚀

---

## ❓ Segítség Kell?

### "git: command not found"
➔ Telepítsd a Git-et: https://git-scm.com/download/win

### "Permission denied" a git push-nál
➔ Adj meg GitHub felhasználónevet és jelszót (vagy personal access token-t)

### A Render oldal "Application failed to respond"
➔ Nézd meg a **Logs** tab-ot a Render dashboardon

### Egyéb hiba
➔ Írd le pontosan mit látsz, és segítek! 

---

**Jó munkát! Ha elakadsz bárhol, kérdezz! 🙌**
