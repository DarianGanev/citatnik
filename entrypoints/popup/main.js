import { matches } from '../../lib/clips.js'
import { readSelection } from '../../lib/page.js'
import { readClips, saveClip, removeClip } from '../../lib/store.js'

const save = document.querySelector('#save')
const status = document.querySelector('#status')
const count = document.querySelector('#count')
const search = document.querySelector('#search')
const empty = document.querySelector('#empty')
const list = document.querySelector('#list')
const item = document.querySelector('#item')
let clips = []

function say(text, error = false) {
  status.textContent = text
  status.classList.toggle('error', error)
}

function render() {
  const shown = clips.filter(clip => matches(clip, search.value))
  count.textContent = shown.length === clips.length ? clips.length : shown.length + ' / ' + clips.length
  empty.textContent = shown.length ? '' : clips.length ? 'Няма съвпадения' : 'Маркирай текст на страницата и го запази.'
  list.replaceChildren()

  for (const clip of shown) {
    const row = item.content.cloneNode(true)
    row.querySelector('blockquote').textContent = clip.text
    const link = row.querySelector('a')
    link.textContent = clip.title
    link.href = clip.url
    link.title = clip.url
    row.querySelector('[data-copy]').onclick = async () => {
      try {
        await navigator.clipboard.writeText(clip.text)
        say('Откъсът е копиран')
      } catch {
        say('Копирането не успя', true)
      }
    }
    const remove = row.querySelector('[data-remove]')
    remove.onclick = async () => {
      remove.disabled = true
      try {
        await removeClip(clip.id)
      } catch {
        remove.disabled = false
        say('Изтриването не успя', true)
        return
      }
      search.focus()
      await reload('Откъсът е изтрит')
    }
    list.append(row)
  }
}

async function refresh() {
  clips = await readClips()
  render()
}

async function reload(text) {
  try {
    await refresh()
    say(text)
  } catch {
    say(text + '. Списъкът не се обнови', true)
  }
}

save.onclick = async () => {
  save.disabled = true
  try {
    const clip = await readSelection()
    const added = await saveClip(clip)
    if (added) search.value = ''
    await reload(added ? 'Откъсът е запазен' : 'Този откъс вече е запазен')
  } catch (err) {
    say(err.message || 'Запазването не успя', true)
  } finally {
    save.disabled = false
  }
}

search.oninput = render
refresh().catch(() => say('Откъсите не могат да се заредят', true))


