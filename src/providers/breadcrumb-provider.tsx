import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { BreadcrumbItem } from "@/types/navigation"

type BreadcrumbContextValue = {
  trail: BreadcrumbItem[]
  setTrail: (items: BreadcrumbItem[]) => void
}

const BreadcrumbContext = createContext<BreadcrumbContextValue | null>(null)

export function BreadcrumbProvider({ children }: { children: ReactNode }) {
  const [trail, setTrailState] = useState<BreadcrumbItem[]>([])

  const setTrail = useCallback((items: BreadcrumbItem[]) => {
    setTrailState(items)
  }, [])

  const value = useMemo(
    () => ({
      trail,
      setTrail,
    }),
    [trail, setTrail],
  )

  return (
    <BreadcrumbContext.Provider value={value}>
      {children}
    </BreadcrumbContext.Provider>
  )
}

function useBreadcrumbContext() {
  const context = useContext(BreadcrumbContext)

  if (!context) {
    throw new Error("useBreadcrumbContext must be used within BreadcrumbProvider")
  }

  return context
}

export function useBreadcrumbTrailItems() {
  return useBreadcrumbContext().trail
}

export function useSetBreadcrumbTrail(items: BreadcrumbItem[]) {
  const { setTrail } = useBreadcrumbContext()

  useEffect(() => {
    setTrail(items)
    return () => setTrail([])
  }, [items, setTrail])
}
