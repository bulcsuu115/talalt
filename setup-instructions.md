# Talált Tárgyak - Telepítési Útmutató

## 1. Supabase Fiók Létrehozása

1. Menj a https://supabase.com oldalra
2. Kattints a "Start your project" gombra
3. Jelentkezz be GitHub fiókkal vagy email címmel
4. Hozz létre egy új projektet:
   - Project name: `talalt-targyak` (vagy tetszőleges)
   - Database password: Válassz egy erős jelszót (mentsd el!)
   - Region: Europe (Frankfurt vagy Amsterdam ajánlott)
   - Pricing plan: Free

## 2. Adatbázis Táblák Létrehozása

1. A Supabase dashboardon menj a **SQL Editor** menüpontra
2. Kattints a **New Query** gombra
3. Másold be és futtasd le az alábbi SQL kódot:

```sql
-- Users tábla (Supabase Auth már kezeli, de extra mezőkhöz)
-- Nincs szükség külön users táblára, az auth.users használható

-- Items tábla
CREATE TABLE items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    date DATE NOT NULL,
    reporter_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    reporter_name TEXT NOT NULL,
    reporter_class TEXT NOT NULL,
    reporter_email TEXT NOT NULL,
    reporter_phone TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index a gyorsabb kereséshez
CREATE INDEX items_reporter_id_idx ON items(reporter_id);
CREATE INDEX items_created_at_idx ON items(created_at DESC);
CREATE INDEX items_category_idx ON items(category);

-- RLS (Row Level Security) bekapcsolása
ALTER TABLE items ENABLE ROW LEVEL SECURITY;

-- Policy: Mindenki olvashatja a tárgyakat
CREATE POLICY "Anyone can view items" ON items
    FOR SELECT
    USING (true);

-- Policy: Bejelentkezett felhasználók adhatnak hozzá tárgyakat
CREATE POLICY "Authenticated users can insert items" ON items
    FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Policy: Csak az admin törölhet tárgyakat
CREATE POLICY "Only admins can delete items" ON items
    FOR DELETE
    USING (
        auth.jwt() ->> 'email' = 'admin@iskola.hu'
    );

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_items_updated_at
    BEFORE UPDATE ON items
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

## 3. Storage Bucket Létrehozása

1. Menj a **Storage** menüpontra a bal oldali menüben
2. Kattints a **New bucket** gombra
3. Bucket name: `item-images`
4. Public bucket: **IGEN** (pipáld be)
5. Kattints a **Create bucket** gombra

## 4. API Kulcsok Beszerzése

1. Menj a **Project Settings** > **API** menüpontra
2. Másold ki az alábbi értékeket:
   - **Project URL** (pl. `https://xyzabc123.supabase.co`)
   - **anon/public key** (hosszú token, kezdődik: `eyJhbG...`)

## 5. Konfiguráció az Alkalmazásban

1. Nyisd meg az `index.html` fájlt
2. Keresd meg a `<div id="supabase-config"` sort
3. Illeszd be a Supabase adatokat:
   ```html
   <div id="supabase-config" 
        data-url="ITT_A_PROJECT_URL" 
        data-key="ITT_AZ_ANON_KEY"
        style="display: none;">
   </div>
   ```

## 6. Alkalmazás Futtatása

### Opció A: Közvetlen megnyitás böngészőben
1. Nyisd meg az `index.html` fájlt a böngészőben
2. **FIGYELEM**: Modern böngészők blokkolhatják a Supabase CDN-t lokális fájlból

### Opció B: Helyi szerver használata (ajánlott)
1. Telepítsd a Node.js-t (https://nodejs.org)
2. Nyiss terminált a projekt mappájában
3. Futtasd: `npm install`
4. Futtasd: `npm run dev`
5. Nyisd meg: http://localhost:3000

## 7. Admin Felhasználó Létrehozása

1. Regisztrálj egy felhasználót az alkalmazásban
2. Email cím: `admin@iskola.hu` (ezt használja a policy)
3. Ez lesz az admin fiók, ami törölhet tárgyakat

## Gyakori Hibák

### "Database not configured"
- Ellenőrizd, hogy kitöltötted-e az index.html-ben a Supabase adatokat

### CORS hiba
- Használj helyi szervert (Opció B) lokális fájl helyett

### "Failed to fetch"
- Ellenőrizd az internet kapcsolatot
- Ellenőrizd, hogy jók-e a Supabase kulcsok

### Képek nem jelennek meg
- Ellenőrizd, hogy a `item-images` bucket publikus-e
- Menj a Storage > item-images > Settings > Public access

## Teszt Felhasználók

Regisztrálj néhány teszt diákot:
- `diak1@iskola.hu` / `jelszó123` (9.A)
- `diak2@iskola.hu` / `jelszó123` (10.B)
- `admin@iskola.hu` / `admin123` (Admin)
