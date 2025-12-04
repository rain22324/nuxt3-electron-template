import type { RouterConfig } from '@nuxt/schema'
import { createMemoryHistory, createWebHashHistory, createWebHistory } from 'vue-router'

// https://router.vuejs.org/api/interfaces/routeroptions.html
export default <RouterConfig> {
  history: (base) => process.client ? createWebHashHistory(base) : createMemoryHistory(base)
}
