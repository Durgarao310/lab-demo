import type { ComponentType } from "react"

export type RegistryComponent = ComponentType<Record<string, unknown>>

export interface Registry<TKey extends string> {
  register: (key: TKey, component: RegistryComponent) => void
  get: <TProps extends Record<string, unknown>>(key: TKey) => ComponentType<TProps>
  has: (key: TKey) => boolean
  keys: () => TKey[]
}

export function createRegistry<TKey extends string>(name: string): Registry<TKey> {
  const map = new Map<TKey, RegistryComponent>()

  return {
    register(key, component) {
      if (map.has(key)) {
        console.warn(`[${name}] Overwriting registry entry for "${key}"`)
      }
      map.set(key, component)
    },
    get<TProps extends Record<string, unknown>>(key: TKey) {
      const component = map.get(key)
      if (!component) {
        throw new Error(`[${name}] No component registered for "${key}"`)
      }
      return component as ComponentType<TProps>
    },
    has(key) {
      return map.has(key)
    },
    keys() {
      return [...map.keys()]
    },
  }
}

export function toRegistryComponent<TProps extends Record<string, unknown>>(
  component: ComponentType<TProps>,
): RegistryComponent {
  return component as unknown as RegistryComponent
}
