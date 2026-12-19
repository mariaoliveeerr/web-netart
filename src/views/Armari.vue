<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import dades from '../data/mismatch.json'
import { urlImatge } from '../imatges'
import ModalAmpliar from '../components/ModalAmpliar.vue'

const pecaAmpliada = ref(null)
const seccioActiva = ref('parts-superiors')

const targetesRef = ref([])
const imatgesRef = ref([])

const partsSuperiors = computed(() =>
  dades.peces.filter((peca) => peca.categoria === 'parts-superiors')
)

const partsInferiors = computed(() =>
  dades.peces.filter((peca) => peca.categoria === 'parts-inferiors')
)

function reduccioMovimentActiva() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function animacionsBloquejades() {
  if (reduccioMovimentActiva()) return true
  const contenidor = document.querySelector('.app-shell')
  return Boolean(contenidor && contenidor.classList.contains('animacions-pausades'))
}

function seleccionarSeccio(categoria) {
  seccioActiva.value = categoria
}

function netejarEstilsTargeta(el, imgEl) {
  if (el) {
    gsap.killTweensOf(el)
    gsap.set(el, { clearProps: 'transform,boxShadow,borderColor' })
  }
  if (imgEl) {
    gsap.killTweensOf(imgEl)
    gsap.set(imgEl, { clearProps: 'transform,filter' })
  }
}

function enEntrarTargeta(el, imgEl) {
  if (!el && !imgEl) return

  if (animacionsBloquejades()) {
    netejarEstilsTargeta(el, imgEl)
    return
  }

  if (el) {
    gsap.killTweensOf(el)
    gsap.to(el, {
      y: -3,
      borderColor: '#ff1493',
      boxShadow:
        '0 0 10px rgba(255, 20, 147, 0.7), 0 0 22px rgba(255, 102, 193, 0.55), 4px 4px 0px #000',
      duration: 0.22,
      ease: 'power2.out',
    })
  }

  if (imgEl) {
    gsap.killTweensOf(imgEl)
    gsap.to(imgEl, {
      rotation: -5,
      scale: 1.03,
      filter:
        'drop-shadow(0 0 8px rgba(255, 20, 147, 0.65)) drop-shadow(-3px 5px 0px rgba(255, 102, 193, 0.45))',
      duration: 0.24,
      ease: 'back.out(1.7)',
    })
  }
}

function enSortirTargeta(el, imgEl) {
  if (el) {
    gsap.killTweensOf(el)
    gsap.to(el, {
      y: 0,
      borderColor: '#000000',
      boxShadow: '0 0 0px rgba(255, 20, 147, 0)',
      duration: 0.2,
      ease: 'power2.out',
      clearProps: 'transform,boxShadow,borderColor',
    })
  }

  if (imgEl) {
    gsap.killTweensOf(imgEl)
    gsap.to(imgEl, {
      rotation: 0,
      scale: 1,
      filter: 'drop-shadow(0px 0px 0px rgba(255, 20, 147, 0))',
      duration: 0.2,
      ease: 'power2.out',
      clearProps: 'transform,filter',
    })
  }
}

function obrirDetall(peca) {
  pecaAmpliada.value = peca
}

function tancarDetall() {
  pecaAmpliada.value = null
}

onBeforeUnmount(() => {
  targetesRef.value.forEach((el, idx) => {
    netejarEstilsTargeta(el, imatgesRef.value[idx])
  })
})
</script>

<template>
  <section class="seccio-armari">
    <div class="dashboard marc-ampli">
      <div class="window-bar">
        <span>MisMatch, el teu armari virtual</span>
        <button type="button" aria-label="Tancar">X</button>
      </div>

      <div class="capcalera-centrada">
        <h2 class="title text-center mb-2">ARMARI</h2>
        <p class="text-center mb-0">
          Explora les peces i tria què vols portar al provador.
        </p>
      </div>

      <div class="inside espai-armari">
        <div class="botons-seccio-superior" role="group" aria-label="Categories de roba">
          <button
            type="button"
            class="tab boto-seccio"
            :class="{ active: seccioActiva === 'parts-superiors' }"
            :aria-pressed="seccioActiva === 'parts-superiors'"
            @click="seleccionarSeccio('parts-superiors')"
          >
            PARTS SUPERIORS
          </button>
          <button
            type="button"
            class="tab boto-seccio"
            :class="{ active: seccioActiva === 'parts-inferiors' }"
            :aria-pressed="seccioActiva === 'parts-inferiors'"
            @click="seleccionarSeccio('parts-inferiors')"
          >
            PARTS INFERIORS
          </button>
        </div>

        <div v-if="seccioActiva === 'parts-superiors'" class="mt-4">
          <h3 class="titol-categoria"></h3>
          <div class="graella-peces">
            <article
              v-for="(peca, idx) in partsSuperiors"
              :key="peca.id"
              :ref="(el) => { if (el) targetesRef[idx] = el }"
              class="targeta-peca"
              tabindex="0"
              role="button"
              :aria-label="`Veure detall de ${peca.nom}`"
              @mouseenter="enEntrarTargeta(targetesRef[idx], imatgesRef[idx])"
              @mouseleave="enSortirTargeta(targetesRef[idx], imatgesRef[idx])"
              @focus="enEntrarTargeta(targetesRef[idx], imatgesRef[idx])"
              @blur="enSortirTargeta(targetesRef[idx], imatgesRef[idx])"
              @click="obrirDetall(peca)"
              @keydown.enter.prevent="obrirDetall(peca)"
              @keydown.space.prevent="obrirDetall(peca)"
            >
              <div class="marc-img">
                <img
                  :ref="(el) => { if (el) imatgesRef[idx] = el }"
                  :src="urlImatge(peca.imatge)"
                  :alt="peca.textAlt || peca.nom"
                  class="img-peca"
                />
              </div>
              <p class="nom-peca">{{ peca.nom }}</p>
            </article>
          </div>
        </div>

        <div v-if="seccioActiva === 'parts-inferiors'" class="mt-4">
          <h3 class="titol-categoria"></h3>
          <div class="graella-peces">
            <article
              v-for="(peca, idx) in partsInferiors"
              :key="peca.id"
              :ref="(el) => { if (el) targetesRef[partsSuperiors.length + idx] = el }"
              class="targeta-peca"
              tabindex="0"
              role="button"
              :aria-label="`Veure detall de ${peca.nom}`"
              @mouseenter="
                enEntrarTargeta(
                  targetesRef[partsSuperiors.length + idx],
                  imatgesRef[partsSuperiors.length + idx]
                )
              "
              @mouseleave="
                enSortirTargeta(
                  targetesRef[partsSuperiors.length + idx],
                  imatgesRef[partsSuperiors.length + idx]
                )
              "
              @focus="
                enEntrarTargeta(
                  targetesRef[partsSuperiors.length + idx],
                  imatgesRef[partsSuperiors.length + idx]
                )
              "
              @blur="
                enSortirTargeta(
                  targetesRef[partsSuperiors.length + idx],
                  imatgesRef[partsSuperiors.length + idx]
                )
              "
              @click="obrirDetall(peca)"
              @keydown.enter.prevent="obrirDetall(peca)"
              @keydown.space.prevent="obrirDetall(peca)"
            >
              <div class="marc-img">
                <img
                  :ref="(el) => { if (el) imatgesRef[partsSuperiors.length + idx] = el }"
                  :src="urlImatge(peca.imatge)"
                  :alt="peca.textAlt || peca.nom"
                  class="img-peca"
                />
              </div>
              <p class="nom-peca">{{ peca.nom }}</p>
            </article>
          </div>
        </div>
      </div>
    </div>

    <ModalAmpliar :peca="pecaAmpliada" @tancar="tancarDetall" />
  </section>
</template>

<style scoped>
.seccio-armari {
  width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 0 1.5rem 2.5rem;
  box-sizing: border-box;
}

.marc-ampli {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto !important;
  position: static !important;
  left: auto !important;
  right: auto !important;
  transform: none !important;
  box-sizing: border-box;
}

.capcalera-centrada {
  margin: 2rem 2rem 1.6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
}

.espai-armari {
  margin: 0.85rem 2.25rem 2.25rem;
}

.botons-seccio-superior {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.boto-seccio {
  width: 100%;
  padding: 0.85rem 1.25rem;
  font-family: 'Michroma', sans-serif;
  font-size: 13px;
  font-weight: 700;
  background-color: var(--c-light-pink, #f8a5e2);
  color: #000;
  border: 2px solid #000;
  margin-bottom: 0;
  cursor: pointer;
  transition: background-color 0.14s ease;
}

.boto-seccio.active,
.boto-seccio:hover {
  background-color: var(--c-pinkish, #ff66c1);
}

.titol-categoria {
  font-family: 'Michroma', sans-serif;
  font-size: 15px;
  font-weight: 900;
  margin-bottom: 1.15rem;
}

.graella-peces {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.targeta-peca {
  background-color: #fff;
  border: 2px solid #000;
  padding: 1.15rem;
  text-align: center;
  cursor: pointer;
  will-change: transform, box-shadow, border-color;
}

.targeta-peca:focus-visible,
.boto-seccio:focus-visible {
  outline: 3px solid #000;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px #ff1493;
}

.marc-img {
  height: 255px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  margin-bottom: 0.85rem;
}

.img-peca {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  transform-origin: center center;
  will-change: transform, filter;
}

.nom-peca {
  margin: 0;
  font-family: 'Michroma', sans-serif;
  font-size: 12px;
  font-weight: 900;
}

@media (max-width: 900px) {
  .graella-peces {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .botons-seccio-superior {
    grid-template-columns: 1fr;
  }

  .graella-peces {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .targeta-peca,
  .img-peca {
    transform: none;
    filter: none;
    box-shadow: none;
  }
}
</style>