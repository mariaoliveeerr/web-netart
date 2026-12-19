export function urlImatge(nom) {
  if (!nom) return ''
  if (nom.startsWith('http') || nom.startsWith('/') || nom.startsWith('data:')) {
    return nom
  }
  const base = import.meta.env.BASE_URL || '/'
  const baseNet = base.endsWith('/') ? base : `${base}/`
  const net = nom.replace(/^\/+/, '')
  if (net.startsWith('img/')) return `${baseNet}${net}`
  return `${baseNet}img/peces/${net}`
}