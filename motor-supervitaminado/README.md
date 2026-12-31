# Motor supervitaminado (extra opcional)

Aquest extra és **opcional** i **no afecta la nota mínima** ni substitueix cap tasca obligatòria. Serveix per veure que la teva feina pot tenir una capa visual molt més professional i motivadora.

Es pot afegir **a sobre de la teva versió** (la que has fet a `xmas/esquelet/`): no has de canviar `app.js`, `dades.js` ni `estils.css`. El motor llegeix el DOM i l'estat que ja has construït i afegeix:

- Un tauler visual amb anell de progrés, nivell de la nit, càrrega del torn i barres per districte.
- Un aspecte més elaborat: fons amb llums, targetes amb vora de prioritat, animacions d'entrada, efectes en passar el ratolí i neu ambiental.
- Detalls d'interacció: ona en clicar els botons, avisos flotants amb l'última acció o l'error, i estat destacat de les cartes enllestides.
- Respecte per l'accessibilitat: contrast alt, focus visible, text alternatiu i aturada de les animacions amb `prefers-reduced-motion`.

## Com afegir-lo

1. Copia `motor.css` i `motor.js` a la mateixa carpeta que el teu `index.html` (al costat de `estils.css` i `app.js`).
2. Obre el teu `index.html`.
3. Afegeix aquesta línia just **després** de l'enllaç a `estils.css`:

```html
<link rel="stylesheet" href="motor.css">
```

4. Afegeix aquesta línia just **després** del `script` d'`app.js`:

```html
<script src="motor.js" defer></script>
```

5. Desa `index.html` i obre'l amb doble clic.

## Com comprovar-lo

1. La pàgina s'obre sense errors a la consola (`F12`).
2. A sota de la capçalera apareix el tauler «Vista augmentada · centre de comandament» amb l'anell de progrés i les barres dels sis districtes.
3. Marca una carta: l'anell, el text del nivell, la barra i el districte canvien; surt un avís flotant i la targeta queda destacada.
4. Les 18 cartes caben a la capacitat de 25 kg per torn i l'estoc de 8 llaços, 5 mantes i 5 torxes arriba exacte, així que en una partida normal els bloquejos no surten. Per comprovar-los, canvia temporalment `CAPACITAT_TORN` a 12 o posa un estoc a 0, prova el missatge d'error i restaura els valors (25 i 8/5/5).
5. Canvia el tema clar/nit: el motor canvia de colors alhora.
6. Reinicia la nit: els indicadors tornen a zero i el tema es conserva.
7. A 375 px no hi ha barra horitzontal.
8. Si al sistema tens activada la reducció de moviment, les animacions i la neu s'aturen.

## Normes

El motor respecta les restriccions de la pràctica: sense POO, sense `fetch`, sense `async`/`await`, sense mòduls, sense `map`/`filter`/`reduce`, sense `sort` i sense `innerHTML`. Funciona amb doble clic i no necessita Node ni cap servidor.

Si decideixes afegir-lo, puja també `motor.css` i `motor.js` a la teva branca `entrega` perquè la pull request sigui completa. Si no el vols, no passa res: la pràctica obligatòria continua sent la dels quatre fitxers de codi i `BITACORA.md`.
