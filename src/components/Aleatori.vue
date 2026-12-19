<script setup>
import { onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  totalSuperiors: {
    type: Number,
    required: true,
  },
  totalInferiors: {
    type: Number,
    required: true,
  },
  indexSuperiorActual: {
    type: Number,
    default: 0,
  },
  indexInferiorActual: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['combinar'])

const botoRef = ref(null)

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

function generarCombinacio() {
  if (!props.totalSuperiors || !props.totalInferiors) return

  let nouSup = Math.floor(Math.random() * props.totalSuperiors)
  let nouInf = Math.floor(Math.random() * props.totalInferiors)

  if (props.totalSuperiors > 1 || props.totalInferiors > 1) {
    let intents = 0
    while (
      nouSup === props.indexSuperiorActual &&
      nouInf === props.indexInferiorActual &&
      intents < 10
    ) {
      nouSup = Math.floor(Math.random() * props.totalSuperiors)
      nouInf = Math.floor(Math.random() * props.totalInferiors)
      intents++
    }
  }

  if (botoRef.value && !animacionsBloquejades()) {
    gsap.killTweensOf(botoRef.value)
    gsap.fromTo(
      botoRef.value,
      {
        scale: 0.94,
        rotation: -2,
        boxShadow: '0 0 14px rgba(255, 20, 147, 0.8), 0 0 26px rgba(255, 102, 193, 0.6)',
      },
      {
        scale: 1,
        rotation: 0,
        boxShadow: '0 0 0px rgba(255, 20, 147, 0)',
        duration: 0.32,
        ease: 'back.out(1.6)',
        clearProps: 'transform,boxShadow',
      }
    )
  }

  emit('combinar', {
    indexSuperior: nouSup,
    indexInferior: nouInf,
  })
}

function enEntrarBoto() {
  if (!botoRef.value || animacionsBloquejades()) return
  gsap.killTweensOf(botoRef.value)
  gsap.to(botoRef.value, {
    scale: 1.03,
    boxShadow: '0 0 10px rgba(255, 20, 147, 0.7), 0 0 22px rgba(255, 102, 193, 0.55)',
    duration: 0.2,
    ease: 'power2.out',
  })
}

function enSortirBoto() {
  if (!botoRef.value) return
  gsap.killTweensOf(botoRef.value)
  gsap.to(botoRef.value, {
    scale: 1,
    boxShadow: '0 0 0px rgba(255, 20, 147, 0)',
    duration: 0.2,
    ease: 'power2.out',
    clearProps: 'transform,boxShadow',
  })
}

onBeforeUnmount(() => {
  if (botoRef.value) gsap.killTweensOf(botoRef.value)
})
</script>

<template>
  <button
    ref="botoRef"
    type="button"
    class="tab boto-aleatori-match"
    aria-label="Combinar roba aleatòriament"
    @mouseenter="enEntrarBoto"
    @mouseleave="enSortirBoto"
    @click="generarCombinacio"
  >
    ALEATORI ★
  </button>
</template>

<style scoped>
.boto-aleatori-match {
  box-sizing: border-box;
  width: max-content;
  max-width: none;
  flex-shrink: 0;
  padding: 1rem 2rem;
  font-family: 'Michroma', sans-serif;
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 0.06em;
  line-height: 1.2;
  background-color: var(--c-light-pink, #f8a5e2);
  color: #000;
  border: 2px solid #000;
  margin-bottom: 0;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.12s ease, transform 0.12s ease;
}

.boto-aleatori-match:hover {
  background-color: var(--c-pinkish, #ff66c1);
}

.boto-aleatori-match:active {
  background-color: var(--c-pink, #ff1493);
  color: #fff;
  transform: translateY(2px);
}

@media (prefers-reduced-motion: reduce) {
  .boto-aleatori-match {
    transition: none;
    transform: none;
    box-shadow: none;
  }
}
</style>