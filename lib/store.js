export async function readClips() {
  const data = await chrome.storage.local.get(null)
  return Object.entries(data)
    .filter(([id]) => id.startsWith('clip-'))
    .map(([id, clip]) => ({ ...clip, id }))
    .sort((a, b) => b.date - a.date)
}

export async function saveClip(clip) {
  const id = 'clip-' + JSON.stringify([clip.url, clip.text])
  const saved = await chrome.storage.local.get(id)
  if (saved[id]) return false
  await chrome.storage.local.set({ [id]: clip })
  return true
}

export function removeClip(id) {
  return chrome.storage.local.remove(id)
}

