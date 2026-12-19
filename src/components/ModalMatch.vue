<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { urlImatge } from '../imatges'

const props = defineProps({
  obert: { type: Boolean, default: false },
  pecaSuperior: { type: Object, default: null },
  pecaInferior: { type: Object, default: null },
})

const emit = defineEmits(['tancar'])

function tancar() {
  emit('tancar')
}

function gestionarTecla(event) {
  if (props.obert && event.key === 'Escape') tancar()
}

onMounted(() => window.addEventListener('keydown', gestionarTecla))
onBeforeUnmount(() => window.removeEventListener('keydown', gestionarTecla))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="obert"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resultat del match"
      @click.self="tancar"
    >
      <div class="dashboard modal-caixa" @click.stop>
        <div class="window-bar">
          <span>MisMatch</span>
          <button type="button" aria-label="Tancar modal de match" @click="tancar">
            X
          </button>
        </div>

        <div class="inside modal-cos">
          <h2 class="title text-center">IT'S A MATCH!</h2>
          <p class="text-center modal-subtitol">
            Combinació aprovada. El conjunt funciona a la perfecció.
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
              CONTINUAR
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
  background-color: rgba(0, 0, 0, 0.35);
}

.modal-caixa {
  width: min(94vw, 980px);
  max-width: 980px;
  max-height: 92vh;
  overflow-y: auto;
  font-family: 'Michroma';
}

.modal-cos {
  padding: 1.65rem 1.85rem;
  background-color: var(--c-white);
  border: 2px solid #000;
}

.modal-subtitol {
  margin: 0.5rem 0 1.4rem;
}

.graella-peces {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.35rem;
}

.caixa-peca-modal {
  background-color: #fff;
  border: 2px solid #000;
  padding: 1.15rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  min-height: 360px;
}

.caixa-peca-modal img {
  width: 100%;
  height: 300px;
  max-width: 100%;
  object-fit: contain;
}

.peu-modal {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
}

.boto-accio {
  width: auto;
  min-width: 220px;
  border: 2px solid #000;
  font-weight: 900;
}

@media (max-width: 720px) {
  .modal-caixa {
    width: 96vw;
  }

  .graella-peces {
    grid-template-columns: 1fr;
  }

  .caixa-peca-modal {
    min-height: 270px;
  }

  .caixa-peca-modal img {
    height: 220px;
  }
}
</style>