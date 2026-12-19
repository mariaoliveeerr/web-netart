const PARELLES_ERROR = [
  ['jacketgroc.png', 'falda2.png'],
  ['jacketadidas.png', 'pantsxandalrosa.png'],
  ['samarretavintage.png', 'falda2.png'],
  ['samarretaedhardy.png', 'falda2.png'],
  ['topdiesel.png', 'falda2.png'],
  ['samarretaart.png', 'falda2.png'],
]

function normalitzarImatge(valor = '') {
  const net = decodeURIComponent(String(valor)).split('/').pop() || ''
  return net.trim().toLowerCase()
}

export function esCombinacioError(pecaSuperior, pecaInferior) {
  if (!pecaSuperior || !pecaInferior) return false

  const sup = normalitzarImatge(pecaSuperior.imatge)
  const inf = normalitzarImatge(pecaInferior.imatge)

  return PARELLES_ERROR.some(([a, b]) => {
    const imgA = normalitzarImatge(a)
    const imgB = normalitzarImatge(b)
    return (sup === imgA && inf === imgB) || (sup === imgB && inf === imgA)
  })
}