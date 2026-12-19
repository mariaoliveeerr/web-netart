<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { urlImatge } from '../imatges'

const props = defineProps({
  peca: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['tancar'])

const visible = ref(false)
const tancant = ref(false)
const overlayRef = ref(null)
const caixaRef = ref(null)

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

async function animarEntrada() {
  visible.value = true
  tancant.value = false
  await nextTick()

  const ov = overlayRef.value
  const bx = caixaRef.value
  if (!ov || !bx) return

  gsap.killTweensOf([ov, bx])

  if (animacionsBloquejades()) {
    gsap.set(ov, { opacity: 1 })
    gsap.set(bx, { clearProps: 'transform,opacity' })
    return
  }

  gsap.fromTo(ov, { opacity: 0 }, { opacity: 1, duration: 0.24, ease: 'power2.out' })
  gsap.fromTo(
    bx,
    { opacity: 0, scale: 0.92, y: 10, rotation: -1.5 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.28,
      ease: 'back.out(1.4)',
      clearProps: 'transform',
    }
  )
}

function sol·licitarTancament() {
  if (tancant.value) return

  const ov = overlayRef.value
  const bx = caixaRef.value

  if (!ov || !bx || animacionsBloquejades()) {
    visible.value = false
    emit('tancar')
    return
  }

  tancant.value = true
  gsap.killTweensOf([ov, bx])

  gsap.to(bx, {
    opacity: 0,
    scale: 0.95,
    y: 8,
    rotation: 1,
    duration: 0.2,
    ease: 'power2.in',
  })

  gsap.to(ov, {
    opacity: 0,
    duration: 0.22,
    ease: 'power2.in',
    onComplete: () => {
      tancant.value = false
      visible.value = false
      emit('tancar')
    },
  })
}

function gestionarTeclat(event) {
  if (event.key === 'Escape' && visible.value && props.peca) {
    event.preventDefault()
    sol·licitarTancament()
  }
}

watch(
  () => props.peca,
  (novaPeca) => {
    if (novaPeca) {
      animarEntrada()
    } else if (!tancant.value) {
      visible.value = false
    }
  },
  { immediate: true }
)

onMounted(() => {
  window.addEventListener('keydown', gestionarTeclat)
})

onUnmounted(() => {
  window.removeEventListener('keydown', gestionarTeclat)
})

function gestionarFonsClick(event) {
  if (event.target === overlayRef.value) {
    sol·licitarTancament()
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible && peca"
      ref="overlayRef"
      class="overlay-modal"
      role="dialog"
      aria-modal="true"
      :aria-label="peca.nom"
      @click="gestionarFonsClick"
    >
      <div ref="caixaRef" class="dashboard caixa-modal">
        <div class="window-bar barra-superior">
          <span class="text-barra"></span>
          <button
            type="button"
            class="boto-tancar"
            aria-label="Tancar modal"
            @click="sol·licitarTancament"
          >
            X
          </button>
        </div>

        <div class="inside contingut-modal">
          <div class="marc-img-modal">
            <img
              :src="urlImatge(peca.imatge)"
              :alt="peca.textAlt"
              class="img-modal"
            />
          </div>
          <p class="mt-4 mb-0 text-center text-wireframe">{{ peca.nom }}</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay-modal {
  position: fixed;
  inset: 0;
  background-color: rgba(254, 170, 255, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  z-index: 2000;
  opacity: 0;
}

.caixa-modal {
  width: 100%;
  max-width: 780px;
  will-change: transform, opacity;
}

.barra-superior {
  padding: 0.7rem 1rem;
}

.text-barra {
  font-family: 'Michroma', sans-serif;
  font-size: 14px;
  font-weight: 900;
}

.boto-tancar {
  font-family: 'Michroma', sans-serif;
  font-size: 13px;
  font-weight: 900;
  padding: 0.25rem 0.65rem;
  cursor: pointer;
}

.contingut-modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
}

.marc-img-modal {
  width: 100%;
  height: 460px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.img-modal {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

.text-wireframe {
  font-family: 'Michroma', sans-serif;
  font-size: 15px;
  font-weight: 900;
  line-height: 1.5;
  color: #000;
}
</style>