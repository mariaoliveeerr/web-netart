<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import dades from '../data/mismatch.json'
import { urlImatge } from '../imatges'
import { esCombinacioError } from '../combinacionsError'
import Aleatori from '../components/Aleatori.vue'
import ModalAmpliar from '../components/ModalAmpliar.vue'
import ModalMatch from '../components/ModalMatch.vue'
import ModalError from '../components/ModalError.vue'

const partsSuperiors = computed(() =>
  dades.peces.filter((peca) => peca.categoria === 'parts-superiors')
)

const partsInferiors = computed(() =>
  dades.peces.filter((peca) => peca.categoria === 'parts-inferiors')
)

const indexSuperior = ref(0)
const indexInferior = ref(0)

const pecaAmpliada = ref(null)
const matchObert = ref(false)
const errorObert = ref(false)

const textBotoMatch = ref('MATCH!')
const botoMatchRef = ref(null)

const caixaSuperiorRef = ref(null)
const caixaInferiorRef = ref(null)
const imgSuperiorRef = ref(null)
const imgInferiorRef = ref(null)

const pecaSuperiorActual = computed(() =>
  partsSuperiors.value.length ? partsSuperiors.value[indexSuperior.value] : null
)

const pecaInferiorActual = computed(() =>
  partsInferiors.value.length ? partsInferiors.value[indexInferior.value] : null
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

function obtenirRefs(tipus) {
  if (tipus === 'superior') {
    return { caixaEl: caixaSuperiorRef.value, imgEl: imgSuperiorRef.value }
  }
  return { caixaEl: caixaInferiorRef.value, imgEl: imgInferiorRef.value }
}

function netejarEstilsGsap(el) {
  if (!el) return
  gsap.killTweensOf(el)
  gsap.set(el, { clearProps: 'transform,opacity,filter,boxShadow,borderColor' })
}

function enEntrarPeca(tipus) {
  const { caixaEl, imgEl } = obtenirRefs(tipus)
  if (!caixaEl && !imgEl) return

  if (animacionsBloquejades()) {
    netejarEstilsGsap(caixaEl)
    netejarEstilsGsap(imgEl)
    return
  }

  if (caixaEl) {
    gsap.killTweensOf(caixaEl)
    gsap.to(caixaEl, {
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

function enSortirPeca(tipus) {
  const { caixaEl, imgEl } = obtenirRefs(tipus)

  if (caixaEl) {
    gsap.killTweensOf(caixaEl)
    gsap.to(caixaEl, {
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

async function animarCanviPeca(tipus, direccio = 1) {
  await nextTick()
  const { caixaEl, imgEl } = obtenirRefs(tipus)
  if (!imgEl) return

  gsap.killTweensOf(imgEl)

  if (animacionsBloquejades()) {
    netejarEstilsGsap(caixaEl)
    netejarEstilsGsap(imgEl)
    return
  }

  if (caixaEl) {
    gsap.killTweensOf(caixaEl)
    gsap.fromTo(
      caixaEl,
      {
        borderColor: '#ff1493',
        boxShadow: '0 0 12px rgba(255, 20, 147, 0.75), 0 0 24px rgba(255, 102, 193, 0.5)',
      },
      {
        borderColor: '#000000',
        boxShadow: '0 0 0px rgba(255, 20, 147, 0)',
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'boxShadow,borderColor',
      }
    )
  }

  gsap.fromTo(
    imgEl,
    {
      opacity: 0.15,
      scale: 0.9,
      x: direccio * 18,
      rotation: direccio * 2.5,
      filter:
        'drop-shadow(0 0 10px rgba(255, 20, 147, 0.75)) drop-shadow(-3px 5px 0px rgba(255, 102, 193, 0.5))',
    },
    {
      opacity: 1,
      scale: 1,
      x: 0,
      rotation: 0,
      filter: 'drop-shadow(0px 0px 0px rgba(255, 20, 147, 0))',
      duration: 0.36,
      ease: 'back.out(1.45)',
      clearProps: 'transform,opacity,filter',
    }
  )
}

function anteriorSuperior() {
  const total = partsSuperiors.value.length
  if (!total) return
  indexSuperior.value = (indexSuperior.value - 1 + total) % total
  animarCanviPeca('superior', -1)
}

function seguentSuperior() {
  const total = partsSuperiors.value.length
  if (!total) return
  indexSuperior.value = (indexSuperior.value + 1) % total
  animarCanviPeca('superior', 1)
}

function anteriorInferior() {
  const total = partsInferiors.value.length
  if (!total) return
  indexInferior.value = (indexInferior.value - 1 + total) % total
  animarCanviPeca('inferior', -1)
}

function seguentInferior() {
  const total = partsInferiors.value.length
  if (!total) return
  indexInferior.value = (indexInferior.value + 1) % total
  animarCanviPeca('inferior', 1)
}

function aplicarCombinacioAleatoria(novaCombinacio) {
  indexSuperior.value = novaCombinacio.indexSuperior
  indexInferior.value = novaCombinacio.indexInferior
  animarCanviPeca('superior', 1)
  animarCanviPeca('inferior', -1)
}

function obrirDetall(peca) {
  if (!peca) return
  pecaAmpliada.value = peca
}

function tancarDetall() {
  pecaAmpliada.value = null
}

function obrirMatch() {
  if (!pecaSuperiorActual.value || !pecaInferiorActual.value) return

  const esError = esCombinacioError(pecaSuperiorActual.value, pecaInferiorActual.value)

  if (!animacionsBloquejades() && botoMatchRef.value) {
    textBotoMatch.value = esError ? 'ERR_04?!' : 'MATCHING...'
    gsap.killTweensOf(botoMatchRef.value)
    gsap.fromTo(
      botoMatchRef.value,
      { x: esError ? -8 : -4, skewX: esError ? -8 : 0 },
      {
        x: 0,
        skewX: 0,
        duration: 0.28,
        ease: 'elastic.out(1, 0.35)',
        onComplete: () => {
          textBotoMatch.value = 'MATCH!'
          if (esError) {
            errorObert.value = true
          } else {
            matchObert.value = true
          }
        },
      }
    )
    return
  }

  textBotoMatch.value = 'MATCH!'
  if (esError) {
    errorObert.value = true
  } else {
    matchObert.value = true
  }
}

function tancarMatch() {
  matchObert.value = false
}

function tancarError() {
  errorObert.value = false
}

onBeforeUnmount(() => {
  netejarEstilsGsap(botoMatchRef.value)
  netejarEstilsGsap(caixaSuperiorRef.value)
  netejarEstilsGsap(caixaInferiorRef.value)
  netejarEstilsGsap(imgSuperiorRef.value)
  netejarEstilsGsap(imgInferiorRef.value)
})
</script>

<template>
  <section class="seccio-provador">
    <div class="dashboard marc-ampli">
      <div class="window-bar">
        <span>MisMatch, el teu provador virtual</span>
        <button type="button" aria-label="Tancar">X</button>
      </div>

      <div class="capcalera-centrada">
        <h2 class="title text-center mb-2">PROVADOR</h2>
        <p class="text-center mb-0">
          Tria la part superior i la part inferior amb les fletxes laterals.
        </p>
      </div>

      <div class="inside espai-provador">
        <div class="zona-provador">
          <div class="fila-superior-amb-aleatori">
            <div class="fila-peca fila-principal">
              <button
                type="button"
                class="tab boto-fletxa"
                aria-label="Part superior anterior"
                @click="anteriorSuperior"
              >
                &lt;
              </button>

              <div
                v-if="pecaSuperiorActual"
                ref="caixaSuperiorRef"
                class="caixa-peca caixa-principal"
                tabindex="0"
                role="button"
                :aria-label="`Ampliar ${pecaSuperiorActual.nom}`"
                @mouseenter="enEntrarPeca('superior')"
                @mouseleave="enSortirPeca('superior')"
                @focus="enEntrarPeca('superior')"
                @blur="enSortirPeca('superior')"
                @click="obrirDetall(pecaSuperiorActual)"
                @keydown.enter.prevent="obrirDetall(pecaSuperiorActual)"
                @keydown.space.prevent="obrirDetall(pecaSuperiorActual)"
                @keydown.left.prevent.stop="anteriorSuperior"
                @keydown.right.prevent.stop="seguentSuperior"
              >
                <span class="pestanya-info" role="tooltip">
                  {{ pecaSuperiorActual.nom }}
                </span>

                <span class="etiqueta-peca">PART SUPERIOR</span>
                <div class="marc-img-provador">
                  <img
                    ref="imgSuperiorRef"
                    :src="urlImatge(pecaSuperiorActual.imatge)"
                    :alt="pecaSuperiorActual.textAlt || pecaSuperiorActual.nom"
                    class="img-peca"
                  />
                </div>
              </div>

              <button
                type="button"
                class="tab boto-fletxa"
                aria-label="Part superior següent"
                @click="seguentSuperior"
              >
                &gt;
              </button>
            </div>

            <div class="bloc-aleatori-dret">
              <Aleatori
                :total-superiors="partsSuperiors.length"
                :total-inferiors="partsInferiors.length"
                :index-superior-actual="indexSuperior"
                :index-inferior-actual="indexInferior"
                @combinar="aplicarCombinacioAleatoria"
              />
            </div>
          </div>

          <div class="fila-peca fila-principal">
            <button
              type="button"
              class="tab boto-fletxa"
              aria-label="Part inferior anterior"
              @click="anteriorInferior"
            >
              &lt;
            </button>

            <div
              v-if="pecaInferiorActual"
              ref="caixaInferiorRef"
              class="caixa-peca caixa-principal"
              tabindex="0"
              role="button"
              :aria-label="`Ampliar ${pecaInferiorActual.nom}`"
              @mouseenter="enEntrarPeca('inferior')"
              @mouseleave="enSortirPeca('inferior')"
              @focus="enEntrarPeca('inferior')"
              @blur="enSortirPeca('inferior')"
              @click="obrirDetall(pecaInferiorActual)"
              @keydown.enter.prevent="obrirDetall(pecaInferiorActual)"
              @keydown.space.prevent="obrirDetall(pecaInferiorActual)"
              @keydown.left.prevent.stop="anteriorInferior"
              @keydown.right.prevent.stop="seguentInferior"
            >
              <span class="pestanya-info" role="tooltip">
                {{ pecaInferiorActual.nom }}
              </span>

              <span class="etiqueta-peca">PART INFERIOR</span>
              <div class="marc-img-provador">
                <img
                  ref="imgInferiorRef"
                  :src="urlImatge(pecaInferiorActual.imatge)"
                  :alt="pecaInferiorActual.textAlt || pecaInferiorActual.nom"
                  class="img-peca"
                />
              </div>
            </div>

            <button
              type="button"
              class="tab boto-fletxa"
              aria-label="Part inferior següent"
              @click="seguentInferior"
            >
              &gt;
            </button>
          </div>

          <div class="zona-match">
            <button
              ref="botoMatchRef"
              type="button"
              class="tab active boto-match"
              @click="obrirMatch"
            >
              {{ textBotoMatch }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <ModalAmpliar :peca="pecaAmpliada" @tancar="tancarDetall" />

    <ModalMatch
      :obert="matchObert"
      :peca-superior="pecaSuperiorActual"
      :peca-inferior="pecaInferiorActual"
      @tancar="tancarMatch"
    />

    <ModalError
      :obert="errorObert"
      :peca-superior="pecaSuperiorActual"
      :peca-inferior="pecaInferiorActual"
      @tancar="tancarError"
    />
  </section>
</template>

<style scoped>
.seccio-provador {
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

.espai-provador {
  margin: 0.85rem 2.25rem 2.25rem;
}

.zona-provador {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3.1rem;
}

.fila-superior-amb-aleatori {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bloc-aleatori-dret {
  position: absolute;
  top: calc(100% + 0.45rem);
  right: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  z-index: 15;
}

.fila-peca {
  display: flex;
  align-items: center;
  justify-content: center;
}

.fila-principal {
  width: 100%;
  max-width: 820px;
  gap: 1.75rem;
}

.boto-fletxa {
  width: 68px;
  height: 68px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 24px;
  background-color: var(--c-light-pink, #feaaafff);
  color: #000;
  border: 2px solid #000;
  margin-bottom: 0;
  cursor: pointer;
  transition: background-color 0.12s ease, transform 0.12s ease;
}

.boto-fletxa:active {
  background-color: var(--c-pinkish, #ff66c1);
  color: #000;
  transform: translateY(2px);
}

.caixa-peca {
  position: relative;
  background-color: #fff;
  border: 2px solid #000;
  text-align: center;
  cursor: pointer;
  will-change: transform, box-shadow, border-color;
}

.caixa-peca:focus-visible,
.boto-fletxa:focus-visible,
.boto-match:focus-visible {
  outline: 3px solid #000;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px #ff1493;
}

.caixa-principal {
  flex: 1;
  max-width: 560px;
  padding: 1.35rem 1.6rem 1.45rem;
}

.etiqueta-peca {
  display: block;
  font-family: 'Michroma', sans-serif;
  font-size: 12px;
  margin-bottom: 0.7rem;
  opacity: 0.75;
}

.marc-img-provador {
  height: 340px;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-peca {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  transform-origin: center center;
  will-change: transform, opacity, filter;
}

.pestanya-info {
  position: absolute;
  top: -2px;
  right: calc(100% + 10px);
  width: 220px;
  background-color: var(--c-light-pink);
  color: #000;
  border: 2px solid #000;
  font-family: 'Michroma', sans-serif;
  font-size: 12px;
  font-weight: 900;
  line-height: 1.4;
  padding: 10px 12px;
  text-align: left;
  opacity: 0;
  visibility: hidden;
  transform: translateX(6px);
  transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
  z-index: 20;
  pointer-events: none;
}

.caixa-peca:hover .pestanya-info,
.caixa-peca:focus-visible .pestanya-info {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
}

.zona-match {
  display: flex;
  justify-content: center;
  margin-top: 0.35rem;
}

.boto-match {
  padding: 1rem 3.25rem;
  font-family: 'Michroma', sans-serif;
  font-size: 20px;
  font-weight: 900;
  letter-spacing: 0.08em;
  background-color: var(--c-pinkish, #ff66c1);
  color: #000;
  border: 2px solid #000;
  margin-bottom: 0;
  cursor: pointer;
  transition: background-color 0.12s ease, transform 0.12s ease;
}

.boto-match:active {
  background-color: var(--c-pink, #ff1493);
  color: #fff;
  transform: translateY(2px);
}

@media (max-width: 900px) {
  .zona-provador {
    gap: 2.35rem;
  }

  .bloc-aleatori-dret {
    position: static;
    margin-top: 1rem;
    align-self: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .img-peca,
  .boto-fletxa,
  .boto-match,
  .caixa-peca {
    transition: none;
    transform: none;
    filter: none;
    box-shadow: none;
  }
}
</style>