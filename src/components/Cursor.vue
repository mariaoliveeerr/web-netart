<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  activa: {
    type: Boolean,
    default: true,
  },
})

const espurnes = ref([])
const refsEspurnes = new Map()
let idComptador = 0
let ultimTemps = 0

const colorsRosa = ['#FF0080', '#FF1493', '#FF66C1', '#FEAAFF', '#FF85E4']
const simbols = ['✦', '✧', '★', '✺', '⋆', '✦']

function reduccioMovimentActiva() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function assignarRef(el, id) {
  if (el) {
    refsEspurnes.set(id, el)
  } else {
    refsEspurnes.delete(id)
  }
}

function eliminarEspurna(id) {
  const el = refsEspurnes.get(id)
  if (el) {
    gsap.killTweensOf(el)
  }
  espurnes.value = espurnes.value.filter((item) => item.id !== id)
}

async function crearEspurna(x, y) {
  if (!props.activa || reduccioMovimentActiva()) return

  const ara = performance.now()
  if (ara - ultimTemps < 20) return
  ultimTemps = ara

  const quantitat = Math.random() > 0.45 ? 2 : 1
  const novesIds = []

  for (let i = 0; i < quantitat; i++) {
    const id = ++idComptador
    const angle = Math.random() * Math.PI * 2
    const distancia = 14 + Math.random() * 28
    const dx = Math.cos(angle) * distancia
    const dy = Math.sin(angle) * distancia + 20

    const novaEspurna = {
      id,
      x: x + (Math.random() * 14 - 7),
      y: y + (Math.random() * 14 - 7),
      dx,
      dy,
      rotacio: Math.random() * 150 - 75,
      mida: `${(14 + Math.random() * 8).toFixed(0)}px`,
      color: colorsRosa[Math.floor(Math.random() * colorsRosa.length)],
      simbol: simbols[Math.floor(Math.random() * simbols.length)],
    }

    espurnes.value.push(novaEspurna)
    novesIds.push(novaEspurna)

    if (espurnes.value.length > 85) {
      const antiga = espurnes.value.shift()
      if (antiga) eliminarEspurna(antiga.id)
    }
  }

  await nextTick()

  for (const item of novesIds) {
    const el = refsEspurnes.get(item.id)
    if (!el) continue

    gsap.fromTo(
      el,
      {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        scale: 0.5,
        rotation: 0,
        opacity: 1,
      },
      {
        x: item.dx,
        y: item.dy,
        scale: 1.1,
        rotation: item.rotacio,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(el, {
            y: item.dy + 16,
            scale: 0.35,
            opacity: 0,
            duration: 0.45,
            ease: 'power1.in',
            onComplete: () => eliminarEspurna(item.id),
          })
        },
      }
    )
  }
}

function gestionarMoviment(event) {
  if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
    return
  }
  crearEspurna(event.clientX, event.clientY)
}

watch(
  () => props.activa,
  (estaActiva) => {
    if (!estaActiva) {
      espurnes.value.forEach((item) => {
        const el = refsEspurnes.get(item.id)
        if (el) gsap.killTweensOf(el)
      })
      espurnes.value = []
    }
  }
)

onMounted(() => {
  window.addEventListener('pointermove', gestionarMoviment, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('pointermove', gestionarMoviment)
  refsEspurnes.forEach((el) => gsap.killTweensOf(el))
  refsEspurnes.clear()
})
</script>

<template>
  <Teleport to="body">
    <div v-if="activa" class="capa-purpurina" aria-hidden="true">
      <span
        v-for="espurna in espurnes"
        :key="espurna.id"
        :ref="(el) => assignarRef(el, espurna.id)"
        class="espurna-rosa"
        :style="{
          left: `${espurna.x}px`,
          top: `${espurna.y}px`,
          color: espurna.color,
          fontSize: espurna.mida,
        }"
      >
        {{ espurna.simbol }}
      </span>
    </div>
  </Teleport>
</template>

<style scoped>
.capa-purpurina {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.espurna-rosa {
  position: fixed;
  user-select: none;
  font-weight: 900;
  will-change: transform, opacity;
  -webkit-text-stroke: 0.7px rgba(138, 0, 79, 0.55);
  text-shadow:
    0 0 6px #ff1493,
    0 0 14px rgba(255, 20, 147, 0.85),
    0 0 20px rgba(254, 170, 255, 0.8);
}

@media (prefers-reduced-motion: reduce) {
  .capa-purpurina {
    display: none;
  }
}
</style>