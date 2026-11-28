import { defineConfig } from 'wxt'

export default defineConfig({
  manifest: {
    name: 'Цитатник',
    description: 'Запази откъс от уеб страница и се върни към източника.',
    permissions: ['activeTab', 'scripting', 'storage'],
    commands: { _execute_action: { suggested_key: { default: 'Alt+Shift+Y' } } },
    icons: { 16: 'icon16.png', 32: 'icon32.png', 128: 'icon128.png' },
  },
})


