# Business Architects

1. Raspakujte ZIP i otvorite folder `Business-Architects` u VS Code-u ili Visual Studiju.
2. Instalirajte Node.js 22.12 ili noviji. Ako nemate pnpm, pokrenite `npm install -g pnpm@10`.
3. U terminalu otvorenog foldera pokrenite `pnpm install --frozen-lockfile`, pa `pnpm dev`.
4. Otvorite adresu iz terminala (obično http://localhost:5173).

Za produkcijsku verziju pokrenite `pnpm build`. Rezultat je u folderu `dist`.

Sadržaj i kontakt podaci su u `src/App.tsx`, stilovi u `src/index.css`, a fotografije u `public/images`. Fontovi se učitavaju sa Google Fonts. Obrazac za upit ne šalje podatke dok se ne poveže servis za slanje.
