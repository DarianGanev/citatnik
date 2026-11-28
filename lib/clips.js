export function makeClip(text, title, url) {
  if (!text.trim()) throw new Error('Маркирай текст на страницата')
  if (text.trim().length > 4000) throw new Error('Откъсът може да е до 4000 знака')
  return {
    text: text.trim(),
    title: title.trim().slice(0, 240) || new URL(url).hostname,
    url,
    date: Date.now(),
  }
}

export function matches(clip, query) {
  const term = query.trim().toLocaleLowerCase('bg')
  return [clip.text, clip.title, clip.url].some(value =>
    value.toLocaleLowerCase('bg').includes(term),
  )
}

