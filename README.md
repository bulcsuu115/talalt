# Talált Tárgyak - Online Adatbázissal

## 📌 Két Verzió

### 1. Helyi Verzió (Fejlesztéshez)
```bash
npm install
npm run dev
```
URL: http://localhost:3001
Adatbázis: Helyi `db.json` fájl

### 2. Online Verzió (Supabase PostgreSQL)
```bash
npm install
npm start
```
URL: http://localhost:10000
Adatbázis: **Supabase PostgreSQL** (online, 24/7)

---

## 🌐 Online Adatbázis Telepítés (Supabase)

### 2. Online Verzió (24/7 működés)

Render.com - **Ingyenes hosting**

---

## 🌐 Online Telepítés (Render.com)

### Lépés 1: Supabase Regisztráció és Projekt Létrehozás

1. **Regisztráció:** https://supabase.com → Sign Up
2. **Új Projekt:** "New Project" gomb
   - Project Name: `talalt-targyak`
   - Database Password: *Mentsd el biztonságos helyre!*
   - Region: `Europe (Frankfurt)`
3. Várakozás: ~2 perc

### Lépés 2: Táblák Létrehozása

Supabase Dashboard → SQL Editor → "New Query", futtatsd le:

```sql
-- Users tábla
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    class VARCHAR(50) NOT NULL,
    role VARCHAR(50) DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Items tábla  
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    reporter_id INTEGER REFERENCES users(id),
    reporter_name VARCHAR(255) NOT NULL,
    reporter_class VARCHAR(50) NOT NULL,
    reporter_email VARCHAR(255) NOT NULL,
    reporter_phone VARCHAR(50),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Lépés 3: Environment Variables Beállítása

1. **Másold ki a Supabase adatokat:**
   - Settings → API → Project URL
   - Settings → API → Anon Public Key
   - Settings → Database → Connection string → URI (cseréld ki a `[YOUR-PASSWORD]` részt!)

2. **Létrehozd a `.env` fájlt** a projekt gyökerében:

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
DATABASE_URL=postgresql://postgres:YOUR-PASSWORD@db.your-project.supabase.co:5432/postgres
JWT_SECRET=valami-nagyon-biztonsagos-titok-123
NODE_ENV=production
```

### Lépés 4: Függőségek Telepítése és Szerver Indítás

```bash
npm install
npm start
```

### Lépés 5: Tesztelés

Nyisd meg: `http://localhost:10000`

1. Regisztrálj új felhasználót
2. Jelentkezz be
3. Adj hozzá tárgyat képpel
4. Ellenőrizd a Supabase Dashboard-on (Table Editor → items)

**Admin:** regisztrálj `admin@iskola.hu` címmel

---

## 🔄 Render.com Deploy (Opcionális 24/7 Online Hosting)

---

## 🔄 Frissítések

```bash
git add .
git commit -m "Update"
git push
```

Render automatikusan újra deployol!

---

## ⚠️ Ingyenes Tier Info

- **Alvás**: 15 perc inaktív után
- **Ébredés**: ~1 perc az első kéréshez
- **Megoldás**: UptimeRobot.com ingyenes monitoring

---

## 🧪 Tesztelés

1. Nyisd meg az online URL-t
2. Regisztrálj
3. Jelentkezz be
4. Próbáld ki!

**Admin**: regisztrálj `admin@iskola.hu` címmel

---

Részletes útmutató: [DEPLOYMENT.md](DEPLOYMENT.md)
