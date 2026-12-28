import { defineConfig, globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'
import neostandard, { resolveIgnoresFromGitignore } from 'neostandard'

export default defineConfig([
  globalIgnores(resolveIgnoresFromGitignore()),
  ...pluginVue.configs['flat/recommended'],
  ...neostandard({
    env: ['browser'],
    files: ['**/*.vue']
  }),
  {
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
])
