# Talált Tárgyak - Online Deployment (Render.com)

## Miért Render.com?

✅ **Teljesen ingyen**  
✅ **24/7 fut** (nem kell hogy a géped menjen)  
✅ **Egyszerű telepítés** GitHub-ról  
✅ **Ingyenes PostgreSQL adatbázis**  
✅ **Automatikus HTTPS**  

---

## 🚀 Telepítési Lépések

### 1. GitHub Repository Létrehozása

1. Menj a https://github.com oldalra
2. Regisztrálj/jelentkezz be
3. Hozz létre új repository-t: `talalt-targyak`
4. Töltsd fel a projekt fájlokat:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/FELHASZNALONEV/talalt-targyak.git
   git push -u origin main
   ```

### 2. Render.com Fiók

1. Menj a https://render.com oldalra
2. Kattints **"Get Started for Free"**
3. Jelentkezz be **GitHub fiókkal**

### 3. PostgreSQL Adatbázis Létrehozása

1. Render dashboard-on kattints **"New +"**
2. Válaszd: **"PostgreSQL"**
3. Beállítások:
   - **Name**: `talalt-targyak-db`
   - **Database**: `talalt_targyak`
   - **User**: `talalt_targyak_user`
   - **Region**: Frankfurt (Europe)
   - **Plan**: **Free**
4. Kattints **"Create Database"**
5. **Másold ki** az **Internal Database URL**-t (pl. `postgresql://user:pass@...`)

### 4. Web Service Létrehozása

1. Kattints **"New +"** > **"Web Service"**
2. **Connect GitHub repository**: `talalt-targyak`
3. Beállítások:
   - **Name**: `talalt-targyak`
   - **Region**: Frankfurt (Europe)
   - **Branch**: `main`
   - **Runtime**: **Node**
   - **Build Command**: `npm install`
   - **Start Command**: `node server-production.js`
   - **Plan**: **Free**

### 5. Environment Variables

A Web Service beállításoknál kattints **"Environment"** > **"Add Environment Variable"**

Adj hozzá:
```
DATABASE_URL = [az Internal Database URL amit kimásoltál]
JWT_SECRET = [egy random string, pl: valami-nagyon-biztonsagos-kulcs-123]
NODE_ENV = production
PORT = 10000
```

### 6. Deploy

Kattints **"Create Web Service"**

A deployment automatikusan elindul. 5-10 perc múlva kész lesz!

---

## 🌐 URL

Az alkalmazás elérhető lesz:
```
https://talalt-targyak.onrender.com
```

(A pontos URL a dashboard-on látható)

---

## 📱 Frontend Deployment

A frontend-et is ki kell tenni valahova. Két opció:

### Opció A: Vercel (ajánlott frontend-hez)

1. https://vercel.com
2. Import GitHub repository
3. Build settings:
   - **Build Command**: (üresen hagyva)
   - **Output Directory**: `.`
4. Environment Variables:
   ```
   API_URL = https://talalt-targyak.onrender.com/api
   ```
5. Deploy

### Opció B: Render Static Site

1. New + > Static Site
2. Connect repository
3. **Publish Directory**: `.`
4. A `api.js`-ben cseréld le az API_URL-t a backend URL-re

---

## 🔧 Konfiguráció Frissítés

A `api.js` fájlban cseréld le:

```javascript
const API_URL = 'https://talalt-targyak.onrender.com/api';
```

---

## ⚠️ Fontos Info

### Ingyenes Tier Limitációk

- **Alvó mód**: 15 perc inaktivitás után a szerver alszik
- **Első kérés**: alvás után 1-2 percet vehet igénybe
- **Havi limit**: 750 óra (elég egy hónapra)

### Megoldás az Alvásra

Használj egy **uptime monitoring** szolgáltatást (pl. UptimeRobot), ami 5 percenként pingelje a szervert.

---

## 🧪 Tesztelés

1. Nyisd meg a Render által adott URL-t
2. Regisztrálj egy fiókot
3. Jelentkezz be
4. Próbáld ki a funkciókat

---

## 🔄 Frissítések

Amikor módosítasz a kódon:
```bash
git add .
git commit -m "Update"
git push
```

Render **automatikusan újra deployal-ja** az alkalmazást!

---

## ❓ Hibakeresés

### "Application failed to respond"
➔ Nézd meg a Logs-ot a Render dashboard-on

### "Cannot connect to database"
➔ Ellenőrizd a DATABASE_URL environment variable-t

### "CORS error"
➔ A `server-production.js`-ben van CORS konfiguráció

---

**Most az alkalmazás 24/7 elérhető lesz, nem kell hogy a géped menjen! 🎉**
