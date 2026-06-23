# Sóc de Poble — Funcionament actual del projecte

Document resumit i pràctic sobre com funciona l’aplicació **tal com està ara mateix al codi**.

## 1) Punt d’entrada de l’app

La web no entra per un backend PHP, sinó per una app React/Vite:

- `index.html`
- `src/app/entry.jsx`

### Flux d’arrancada
1. `index.html` pinta un esquelet inicial.
2. `src/app/entry.jsx` executa el boot.
3. Abans de renderitzar, fa un `preBootCheck()`.
4. Després munta `App` dins del router.
5. Quan `App` acaba d’entrar, marca `document.documentElement.dataset.hydrated = '1'`.
6. Si això no passa en 5 segons, `index.html` injecta el fallback fatal:
   - “Sóc de Poble no respon.”

## 2) Què usa de “base de dades”

El projecte **sí que usa BD real**.

### BD remota
La connexió principal està a:

- `src/supabaseClient.js`
- `.env.local`

Variables actives:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Per tant, el projecte està preparat per llegir i escriure a **Supabase**.

### Dades que depenen de Supabase
Els punts principals són:

- `posts`
- `market_items`
- `messages`
- `conversations`
- `profiles`
- `towns`
- `notifications`

## 3) Persistència local

A banda de Supabase, també hi ha persistència local:

- `localStorage`
- `IndexedDB`
- `idb-keyval`
- `OPFS` / `PowerSync` en parts del projecte

### Important
El projecte no és “només BD” ni “només fitxers”.  
És una arquitectura **híbridada**:

- Supabase com a font remota principal
- caché local per rendiment/offline
- motor local OPFS/PowerSync en algunes capes

## 4) El mur

La secció `/mur` ix de:

- `src/pages/MurPage.jsx`

I aquesta pantalla consulta:

- `supabaseService.getPosts(...)`

### Com es comporta
- Si Supabase retorna posts, es pinten.
- Si no hi ha dades o hi ha RLS/permisos/consulta buida, el mur pot quedar buit.
- Hi ha caché local a `getPosts()`, però no inventa contingut.

### Conclusió
El mur **no està hardcoded completament**.  
Llig de BD real i guarda una part en caché.

## 5) El mercat

La secció `/mercat` llig de:

- `marketService.getMarketItems(...)`

Fonts:

- Supabase `market_items`
- caché local en `localStorage` i `IndexedDB`

## 6) El xat

### Llistat de xats
El xat llig de:

- `ChatList`
- `chatService.getConversations(user.id)`

### Missatges
Els missatges es lligen amb:

- `supabaseService.getConversationMessages(...)`

### Punt clau
Si no hi ha usuari autenticat vàlid en local:

- `ChatList` no consulta converses
- `getConversations()` retorna buit per a guests o IDs no vàlids

Això vol dir que el xat pot aparéixer buit **encara que el sistema funcione**.

## 7) Auth i sessió

L’autenticació no està en un `AuthProvider` clàssic separat.  
Ara mateix es sincronitza amb:

- `src/app/BootstrapProvider.jsx`
- `src/domain/auth/useAuthStore.js`

`BootstrapProvider`:

- fa `supabase.auth.getSession()`
- escolta `onAuthStateChange`
- posa l’estat dins del store de `useAuthStore`

## 8) Rutes principals

Les rutes estan a:

- `src/app/App.jsx`
- `src/AppRouter.jsx`

Rutes destacades:

- `/chats`
- `/xat` → redirecció a `/chats`
- `/mur`
- `/mercat`
- `/pobles`
- `/mapa`
- `/multimedia`
- `/notes`
- `/connectar`
- `/cerca`
- `/perfil`

## 9) Shell visual i menú

La carcassa principal està a:

- `src/app/AppLayout.jsx`

Ací hi ha:

- menú lateral
- barra superior amb accions ràpides
- menú inferior mòbil

## 10) Procés de boot i proteccions

Hi ha diversos guàrdies:

- `preBootCheck()` a `src/app/preBootCheck.js`
- `SystemGuardian`
- `VersionGatekeeper`
- `SafeShell`
- `PwaUpdater`
- `BackgroundWorkers`

### Per què ix el fallback fatal
Si alguna cosa falla abans de marcar la hidratació:

- import trencat
- error de render
- espera massa llarga en el boot
- problema amb `preBootCheck()`

llavors `index.html` mostra el fallback fatal.

## 11) Cache / offline / local-first

El projecte té una capa local-first important:

- `PowerSync`
- `OPFS`
- `IndexedDB`
- Service Worker PWA

Fitxers rellevants:

- `src/components/gates/LocalFirstGate.jsx`
- `src/components/core/BackgroundWorkers.jsx`
- `src/data/idbMigrations.js`

## 12) Mode de mocks

Ara mateix:

- `VITE_ENABLE_MOCKS=false`

Això vol dir:

- no s’inventen dades per defecte
- si la BD no respon o no hi ha files visibles, les seccions poden quedar buides

## 13) Com executar-ho en local

### Mode desenvolupament

```bash
npm run dev
```

Després obri:

- `http://localhost:3333`

### Rutes útils

- `http://localhost:3333/mur`
- `http://localhost:3333/chats`
- `http://localhost:3333/xat`
- `http://localhost:3333/mercat`

## 14) Resum curt

El projecte actual és:

- **React + Vite**
- **Supabase com a BD principal**
- **caché local i offline-first**
- **PWA / Service Worker**
- **rutes SPA**

No és una web PHP clàssica.

---

## Nota de depuració actual

Hi havia un crash de render en `src/app/AppLayout.jsx` perquè s’estava usant `Plus` sense importar-lo.  
Eixe error trencava l’arrancada i feia aparéixer el fallback de “no respon”.

