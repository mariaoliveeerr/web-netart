<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import PurpurinaCursor from './components/Cursor.vue'
import ModalBenvinguda from './components/ModalBenvinguda.vue'
import { moureFocusAmbFletxa } from './accessibilitat'

const router = useRouter()
const animacionsActives = ref(true)
const benvingudaOberta = ref(true)

function alternarAnimacions() {
  animacionsActives.value = !animacionsActives.value
}

function obrirBenvinguda() {
  benvingudaOberta.value = true
}

function tancarBenvinguda() {
  benvingudaOberta.value = false
}

function anarAlProvador() {
  benvingudaOberta.value = false
  router.push('/provador')
}

function gestionarTeclatGlobal(event) {
  if (benvingudaOberta.value) return
  moureFocusAmbFletxa(event, document)
}

onMounted(() => {
  window.addEventListener('keydown', gestionarTeclatGlobal)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', gestionarTeclatGlobal)
})
</script>

<template>
  <div class="app-shell" :class="{ 'animacions-pausades': !animacionsActives }">
    <nav class="nav-mismatch" aria-label="Navegació principal">
      <button
        type="button"
        class="tab nav-btn boto-ajuda"
        @click="obrirBenvinguda"
      >
        Ajuda
      </button>

      <div class="nav-enllacos">
        <RouterLink to="/armari" class="tab nav-btn">ARMARI</RouterLink>
        <RouterLink to="/provador" class="tab nav-btn">PROVADOR</RouterLink>
      </div>

      <button
        type="button"
        class="tab nav-btn boto-animacio"
        :aria-pressed="!animacionsActives"
        @click="alternarAnimacions"
      >
        {{ animacionsActives ? 'Pausar animacions' : 'Activar animacions' }}
      </button>
    </nav>

    <main id="contingut-principal" class="vista-container" tabindex="-1">
      <RouterView />
    </main>

    <PurpurinaCursor :activa="animacionsActives" />

    <ModalBenvinguda
      :obert="benvingudaOberta"
      @tancar="tancarBenvinguda"
      @entrar-provador="anarAlProvador"
    />
  </div>
</template>

<style scoped>
.app-shell {
  width: 92vw;
  max-width: 1320px;
  min-height: 90vh;
  margin: 24px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 14px;
}

.nav-mismatch {
  position: sticky;
  top: 14px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  z-index: 900;
}

.nav-enllacos {
  grid-column: 2;
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.nav-btn {
  width: auto;
  min-width: 170px;
  text-align: center;
  text-decoration: none;
  color: #000;
  border: 2px solid #000;
  font-weight: 900;
  margin-bottom: 0;
}

.nav-btn:focus-visible {
  outline: 3px solid #000;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px #ff1493;
}

.nav-btn.router-link-active {
  background-color: var(--c-pinkish);
}

.boto-ajuda {
  grid-column: 1;
  justify-self: start;
  background-color: var(--c-light-pink);
  cursor: pointer;
  margin-left: clamp(14px, 2.5vw, 28px);
}

.boto-animacio {
  grid-column: 3;
  justify-self: end;
  background-color: var(--c-light-pink);
  cursor: pointer;
  margin-right: clamp(14px, 2.5vw, 28px);
}

.vista-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  scroll-margin-top: 90px;
}

.vista-container:focus {
  outline: none;
}

.animacions-pausades :deep(*),
.animacions-pausades :deep(*::before),
.animacions-pausades :deep(*::after) {
  animation-play-state: paused !important;
  transition: none !important;
}

@media (max-width: 900px) {
  .nav-mismatch {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }

  .boto-ajuda {
    margin-left: 0;
  }

  .boto-animacio {
    margin-right: 12px;
  }
}
</style>