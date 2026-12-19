# web-netart

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

MisMatch 💿

Your virtual Y2K wardrobe

MisMatch és una experiència digital interactiva inspirada en l'estètica Y2K i la cultura visual dels anys 2000. El projecte proposa un armari virtual experimental on l'usuari pot explorar diferents peces de roba, crear combinacions inesperades i jugar amb el concepte de mismatch: trencar les normes convencionals de la moda i experimentar amb estils diferents.

La web transforma l'experiència de vestir-se en una proposta artística digital, combinant disseny visual, interacció, animació i elements propis de la cultura d'Internet.

✨ Objectiu artístic

L'objectiu de MisMatch és explorar la moda com una forma d'expressió personal i creativa a través d'una experiència digital inspirada en l'estètica dels anys 2000.

La proposta utilitza colors intensos, tipografies expressives, efectes visuals, elements gràfics i animacions per recrear un univers digital Y2K.

L'usuari no només consulta peces de roba, sinó que participa activament en l'experiència, experimentant amb combinacions i descobrint resultats inesperats.

🖥️ Funcionalitats

El projecte es divideix principalment en dues seccions:

1. Armari

Exploració de les peces de roba disponibles.

Organització de les peces en categories: parts superiors i parts inferiors.

Visualització ampliada de les peces seleccionades.

Interacció amb les targetes de roba.

2. Provador

Combinació de peces superiors i inferiors.

Navegació entre les diferents peces disponibles.

Generació de combinacions aleatòries.

Funció MATCH per descobrir si una combinació funciona o genera un resultat inesperat.

Finestres emergents amb informació i resultats de les interaccions.

Altres elements interactius

Cursor personalitzat amb efecte de purpurina.

Animacions i efectes visuals amb GSAP.

Finestra inicial de benvinguda i ajuda.

Control per activar i pausar les animacions.

Navegació accessible mitjançant teclat.

🛠️ Tecnologies utilitzades

Vue 3: desenvolupament de la interfície i dels components.

Vite: eina de desenvolupament i compilació del projecte.

Vue Router: navegació entre les diferents seccions.

Bootstrap 5: framework CSS per a l'estructura i el disseny.

CSS3: personalització visual i adaptació responsive.

GSAP: animacions i efectes interactius.

JSON: emmagatzematge i organització de les peces de roba.

📂 Estructura del projecte

web-netart/
├── public/
│   └── img/
│       └── peces/
├── src/
│   ├── assets/
│   │   └── main.css
│   ├── components/
│   │   ├── Aleatori.vue
│   │   ├── Cursor.vue
│   │   ├── ModalAmpliar.vue
│   │   ├── ModalBenvinguda.vue
│   │   ├── ModalError.vue
│   │   └── ModalMatch.vue
│   ├── data/
│   │   └── mismatch.json
│   ├── router/
│   │   └── index.js
│   ├── views/
│   │   ├── Armari.vue
│   │   └── Provador.vue
│   ├── accessibilitat.js
│   ├── combinacionsError.js
│   ├── imatges.js
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js

♿ Accessibilitat i usabilitat

El projecte incorpora diferents mesures per facilitar la interacció:

Textos alternatius descriptius a les imatges.

Etiquetes ARIA per identificar elements interactius.

Navegació mitjançant teclat.

Indicadors visuals de focus.

Adaptació responsive per a diferents dispositius.

Opció de reducció del moviment i control de les animacions.

🚀 Instal·lació i execució

Per executar el projecte localment, cal tenir instal·lat Node.js i npm.

Descarregar o clonar el repositori.

Obrir la carpeta del projecte des d'un terminal.

Instal·lar les dependències:

```sh
npm install

Iniciar el servidor de desenvolupament:

npm run dev

Obrir l'adreça local que proporciona Vite al navegador.

Compilació per a producció

Per generar la versió final del projecte:

npm run build

Els fitxers preparats per publicar es generen a la carpeta dist/.

Per comprovar la compilació localment:

npm run preview

🌐 Publicació

El projecte està preparat per publicar-se mitjançant GitHub Pages i Firebase Hosting.

GitHub: [Afegir aquí l'enllaç del repositori]

GitHub Pages: [Afegir aquí l'URL de la web]

Firebase Hosting: [Afegir aquí l'URL de la web]

🎨 Concepte

MisMatch reivindica la llibertat d'experimentar amb la moda, combinar elements aparentment incompatibles i trencar les convencions estètiques.

A través d'una interfície inspirada en els primers anys d'Internet, el projecte converteix la navegació en una experiència visual i interactiva on cada combinació pot donar lloc a un resultat diferent.

Don't match. Be MisMatch. 💗
