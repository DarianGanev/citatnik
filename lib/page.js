import { makeClip } from './clips.js'

export async function readSelection() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id || !/^https?:\/\//i.test(tab.url || '')) {
    throw new Error('Отвори уеб страница, за да запазиш откъс')
  }

  let results
  try {
    results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => ({
        text: window.getSelection()?.toString() || '',
        title: document.title,
        url: location.href,
      }),
    })
  } catch {
    throw new Error('Браузърът не дава достъп до тази страница')
  }
  const page = results[0]?.result
  if (!page) throw new Error('Страницата не върна избрания текст')
  return makeClip(page.text, page.title, page.url)
}

