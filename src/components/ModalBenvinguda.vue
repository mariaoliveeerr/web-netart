<script setup>
import { onBeforeUnmount, onMounted } from 'vue'

const props = defineProps({
  obert: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['tancar', 'entrar-provador'])

function tancarModal() {
  emit('tancar')
}

function entrarProvador() {
  emit('entrar-provador')
  emit('tancar')
}

function gestionarTecla(event) {
  if (props.obert && event.key === 'Escape') {
    tancarModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', gestionarTecla)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', gestionarTecla)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="obert"
      class="modal-fons-rosa"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titol-modal-benvinguda"
      @click.self="tancarModal"
    >
      <div class="dashboard modal-finestra" @click.stop @mousedown.stop>
        <div class="window-bar">
          <span>MisMatch — Guia d'inici</span>
          <button
            type="button"
            aria-label="Tancar modal de benvinguda"
            @click.stop="tancarModal"
          >
            X
          </button>
        </div>

        <div class="inside modal-contingut">
          <h2 id="titol-modal-benvinguda" class="title text-center mb-2">
            BENVINGUDA A MISMATCH
          </h2>
          <p class="subtitol-modal text-center">
            Crea combinacions Y2K, explora les peces i descobreix el teu match.
          </p>

          <div class="llista-instruccions">
            <div class="bloc-instruccio">
              <span class="etiqueta-pas">01 · ARMARI</span>
              <p>
                Filtra entre <strong>Parts superiors</strong> i
                <strong>Parts inferiors</strong>. Mou-te amb les fletxes i clica
                qualsevol peça per ampliar-la.
              </p>
            </div>

            <div class="bloc-instruccio">
              <span class="etiqueta-pas">02 · PROVADOR</span>
              <p>
                Canvia cada peça amb les fletxes <strong>&lt;</strong> i
                <strong>&gt;</strong> (o <strong>←</strong> / <strong>→</strong>
                sobre la peça) o fes servir <strong>ALEATORI ★</strong>.
              </p>
            </div>

            <div class="bloc-instruccio">
              <span class="etiqueta-pas">03 · MATCH!</span>
              <p>
                Quan t'agradi la combinació, prem <strong>MATCH!</strong> per
                obrir el resum del look.
              </p>
            </div>
          </div>

          <div class="accions-modal">
            <button
              type="button"
              class="tab active boto-entrar"
              @click.stop="entrarProvador"
            >
              ENTRAR AL PROVADOR ★
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-fons-rosa {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgba(255, 102, 193, 0.58);
  backdrop-filter: blur(4px);
  pointer-events: auto;
  cursor: pointer;
}

.modal-finestra {
  width: 100%;
  max-width: 640px;
  margin: 0 !important;
  position: relative !important;
  left: auto !important;
  right: auto !important;
  transform: none !important;
  background-color: var(--c-light-pink, #f8a5e2);
  border: 2px solid #000;
  box-shadow:
    0 0 18px rgba(255, 20, 147, 0.65),
    8px 8px 0px #000;
  box-sizing: border-box;
  font-family: 'Michroma', sans-serif;
  cursor: default;
}

.modal-finestra :is(.window-bar, .title, button, span, p, strong) {
  font-family: 'Michroma', sans-serif;
}

.modal-contingut {
  margin: 1.25rem;
  padding: 1.5rem;
  background-color: #fff;
  border: 2px solid #000;
  box-sizing: border-box;
}

.subtitol-modal {
  font-size: 11px;
  line-height: 1.65;
  color: #000;
  margin: 0 0 1.25rem;
}

.llista-instruccions {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.bloc-instruccio {
  background-color: var(--c-light-pink, #f8a5e2);
  border: 2px solid #000;
  padding: 0.85rem 1rem;
}

.etiqueta-pas {
  display: inline-block;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.05em;
  background-color: var(--c-pinkish, #ff66c1);
  color: #000;
  border: 2px solid #000;
  padding: 0.22rem 0.55rem;
  margin-bottom: 0.5rem;
}

.bloc-instruccio p {
  margin: 0;
  font-size: 11px;
  line-height: 1.6;
  color: #000;
}

.accions-modal {
  display: flex;
  justify-content: center;
  margin-top: 1.35rem;
}

.boto-entrar {
  padding: 0.9rem 2rem;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.06em;
  background-color: var(--c-pinkish, #ff66c1);
  color: #000;
  border: 2px solid #000;
  margin-bottom: 0;
  cursor: pointer;
  transition: transform 0.12s ease, background-color 0.12s ease, box-shadow 0.14s ease;
}

.boto-entrar:hover {
  background-color: var(--c-pink, #ff1493);
  color: #fff;
  box-shadow: 0 0 12px rgba(255, 20, 147, 0.75);
}

.boto-entrar:active {
  transform: translateY(2px);
}

@media (max-width: 600px) {
  .modal-contingut {
    margin: 0.75rem;
    padding: 1rem;
  }

  .bloc-instruccio p {
    font-size: 10px;
  }

  .boto-entrar {
    width: 100%;
    padding: 0.85rem 1rem;
    font-size: 11px;
  }
}
</style>