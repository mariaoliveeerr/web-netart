<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import { urlImatge } from '../imatges'

const props = defineProps({
  obert: { type: Boolean, default: false },
  pecaSuperior: { type: Object, default: null },
  pecaInferior: { type: Object, default: null },
})

const emit = defineEmits(['tancar'])

const overlayRef = ref(null)
const fonsGlitchRef = ref(null)
const frangesRef = ref([])
const finestraRef = ref(null)
const titolRef = ref(null)
const textGlitch = ref('ERR_04 // NO MATCH')

let timelineGlitch = null
let loopFons = null
let intervalText = null

const missatgesGlitch = [
  'ERR_04 // NO MATCH',
  'M!SM@TCH_FAIL',
  'CONJUNT CORROMPUT',
  'ERROR DE COMBINACIÓ',
]

function netejarAnimacio() {
  timelineGlitch?.kill()
  timelineGlitch = null
  loopFons?.kill()
  loopFons = null
  if (intervalText) {
    clearInterval(intervalText)
    intervalText = null
  }
  if (overlayRef.value) {
    gsap.killTweensOf(overlayRef.value)
    gsap.set(overlayRef.value, { clearProps: 'backgroundColor,filter' })
  }
  if (fonsGlitchRef.value) {
    gsap.killTweensOf(fonsGlitchRef.value)
    gsap.set(fonsGlitchRef.value, { clearProps: 'transform,opacity,filter' })
  }
  frangesRef.value.forEach((el) => {
    if (!el) return
    gsap.killTweensOf(el)
    gsap.set(el, { clearProps: 'transform,opacity,scaleX' })
  })
  if (finestraRef.value) {
    gsap.killTweensOf(finestraRef.value)
    gsap.set(finestraRef.value, { clearProps: 'transform,filter' })
  }
  if (titolRef.value) {
    gsap.killTweensOf(titolRef.value)
    gsap.set(titolRef.value, { clearProps: 'transform,textShadow' })
  }
}

function animacionsPausades() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true
  return Boolean(document.querySelector('.app-shell')?.classList.contains('animacions-pausades'))
}

async function executarGlitch() {
  await nextTick()
  netejarAnimacio()

  textGlitch.value = missatgesGlitch[0]
  if (animacionsPausades()) {
    textGlitch.value = 'ERROR // NO MATCH!'
    return
  }

  let pas = 0
  intervalText = setInterval(() => {
    pas += 1
    if (pas < missatgesGlitch.length * 2) {
      textGlitch.value = missatgesGlitch[pas % missatgesGlitch.length]
    } else {
      clearInterval(intervalText)
      intervalText = null
      textGlitch.value = 'ERROR // NO MATCH!'
    }
  }, 60)

  const overlay = overlayRef.value
  const fons = fonsGlitchRef.value
  const franges = frangesRef.value.filter(Boolean)
  const caixa = finestraRef.value
  const titol = titolRef.value

  timelineGlitch = gsap.timeline()

  if (overlay) {
    timelineGlitch.fromTo(
      overlay,
      { backgroundColor: 'rgba(0, 240, 255, 0.45)' },
      { backgroundColor: 'rgba(255, 20, 147, 0.65)', duration: 0.16, ease: 'power2.out' },
      0
    )
  }

  if (fons) {
    timelineGlitch.fromTo(
      fons,
      { x: -24, scaleX: 1.06, opacity: 0.95 },
      { x: 0, scaleX: 1, opacity: 0.85, duration: 0.35, ease: 'power3.out' },
      0
    )
  }

  if (franges.length) {
    timelineGlitch.fromTo(
      franges,
      { xPercent: (i) => (i % 2 === 0 ? -35 : 35), scaleY: 1.8, opacity: 1 },
      { xPercent: 0, scaleY: 1, opacity: 0.65, duration: 0.28, stagger: 0.03, ease: 'steps(4)' },
      0.02
    )
  }

  if (caixa) {
    timelineGlitch
      .fromTo(caixa, { scale: 0.95, x: 0 }, { scale: 1, duration: 0.14, ease: 'power3.out' }, 0)
      .to(caixa, { x: -12, skewX: -4, duration: 0.045 })
      .to(caixa, { x: 14, skewX: 5, duration: 0.045 })
      .to(caixa, { x: -8, skewX: -2, duration: 0.045 })
      .to(caixa, { x: 0, skewX: 0, duration: 0.08 })
  }

  if (titol) {
    timelineGlitch.to(
      titol,
      { textShadow: '3px 0 #00f0ff, -3px 0 #ff0055', repeat: 6, yoyo: true, duration: 0.055 },
      0
    )
  }

  loopFons = gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
  if (fons) {
    loopFons
      .to(fons, { x: -14, skewX: -2, duration: 0.06, ease: 'steps(2)' })
      .to(fons, { x: 18, skewX: 3, duration: 0.06, ease: 'steps(2)' })
      .to(fons, { x: 0, skewX: 0, duration: 0.08 })
  }
  if (franges.length) {
    loopFons.to(
      franges,
      { x: (i) => (i % 2 === 0 ? 36 : -36), opacity: 0.9, duration: 0.07, stagger: { each: 0.02, from: 'random' }, ease: 'steps(2)' },
      0
    )
    loopFons.to(franges, { x: 0, opacity: 0.45, duration: 0.12, ease: 'steps(2)' }, 0.1)
  }
}

watch(() => props.obert, (obert) => (obert ? executarGlitch() : netejarAnimacio()), { immediate: true })

function tancar() {
  netejarAnimacio()
  emit('tancar')
}

onBeforeUnmount(netejarAnimacio)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="obert"
      ref="overlayRef"
      class="modal-backdrop es-error"
      role="dialog"
      aria-modal="true"
      aria-label="Error de combinació"
      @click.self="tancar"
    >
      <div ref="fonsGlitchRef" class="fons-glitch-y2k" aria-hidden="true">
        <div class="capa-rgb capa-cian"></div>
        <div class="capa-rgb capa-magenta"></div>
        <div class="scanlines"></div>
        <div
          v-for="n in 7"
          :key="n"
          :ref="(el) => { if (el) frangesRef[n - 1] = el }"
          class="franja-glitch"
          :style="{ top: `${n * 12}%` }"
        ></div>
      </div>

      <div ref="finestraRef" class="dashboard modal-caixa" @click.stop>
        <div class="window-bar barra-error">
          <span>SYSTEM_ALERT // MISMATCH_ERR</span>
          <button type="button" aria-label="Tancar modal d'error" @click="tancar">
            X
          </button>
        </div>

        <div class="inside modal-cos">
          <h2 ref="titolRef" class="title text-center">{{ textGlitch }}</h2>
          <p class="text-center modal-subtitol">
            Aquest conjunt no combina gens ni mica. Revisa les peces al provador.
          </p>

          <div class="graella-peces">
            <div v-if="pecaSuperior" class="caixa-peca-modal">
              <img
                :src="urlImatge(pecaSuperior.imatge)"
                :alt="pecaSuperior.textAlt || pecaSuperior.nom"
              />
              <span>{{ pecaSuperior.nom }}</span>
            </div>
            <div v-if="pecaInferior" class="caixa-peca-modal">
              <img
                :src="urlImatge(pecaInferior.imatge)"
                :alt="pecaInferior.textAlt || pecaInferior.nom"
              />
              <span>{{ pecaInferior.nom }}</span>
            </div>
          </div>

          <div class="peu-modal">
            <button type="button" class="tab active boto-accio" @click="tancar">
              REINTENTAR LOOK
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow: hidden;
  background-color: rgba(255, 20, 147, 0.65);
}

.fons-glitch-y2k {
  position: absolute;
  inset: -16px;
  pointer-events: none;
  z-index: 0;
}

.capa-rgb {
  position: absolute;
  inset: 0;
  mix-blend-mode: screen;
  opacity: 0.45;
}

.capa-cian {
  background: repeating-linear-gradient(
    90deg,
    rgba(0, 240, 255, 0.22) 0px,
    rgba(0, 240, 255, 0.22) 6px,
    transparent 6px,
    transparent 26px
  );
  transform: translateX(-10px);
}

.capa-magenta {
  background: repeating-linear-gradient(
    -90deg,
    rgba(255, 0, 85, 0.28) 0px,
    rgba(255, 0, 85, 0.28) 8px,
    transparent 8px,
    transparent 34px
  );
  transform: translateX(10px);
}

.scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.34) 0px,
    rgba(0, 0, 0, 0.34) 2px,
    transparent 2px,
    transparent 6px
  );
  animation: desplacamentScanlines 0.45s steps(4) infinite;
}

.franja-glitch {
  position: absolute;
  left: -8%;
  width: 116%;
  height: 18px;
  background: linear-gradient(
    90deg,
    rgba(0, 240, 255, 0.65),
    rgba(255, 20, 147, 0.8),
    rgba(255, 0, 85, 0.7)
  );
  border-top: 2px solid #000;
  border-bottom: 2px solid #000;
  opacity: 0.55;
  mix-blend-mode: hard-light;
}

.modal-caixa {
  position: relative;
  z-index: 2;
  max-width: 760px;
  font-family: 'Michroma';
}

.barra-error {
  background-color: var(--c-pink);
  color: #fff;
}

.modal-cos {
  padding: 1.25rem;
  background-color: var(--c-white);
  border: 2px solid #000;
}

.modal-subtitol {
  margin: 0.5rem 0 1.25rem;
}

.graella-peces {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.caixa-peca-modal {
  background-color: #fff;
  border: 2px solid #000;
  padding: 0.85rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
}

.caixa-peca-modal img {
  max-height: 210px;
  max-width: 100%;
  object-fit: contain;
}

.peu-modal {
  display: flex;
  justify-content: center;
  margin-top: 1.35rem;
}

.boto-accio {
  width: auto;
  min-width: 210px;
  border: 2px solid #000;
  font-weight: 900;
}

@keyframes desplacamentScanlines {
  0% { transform: translateY(0); }
  100% { transform: translateY(6px); }
}

@media (max-width: 640px) {
  .graella-peces {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scanlines,
  .franja-glitch,
  .capa-rgb {
    animation: none;
    transform: none;
  }
}
</style>