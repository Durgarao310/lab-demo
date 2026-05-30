import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { Camp } from "@/types/camp"
import type { AddCampFormValues } from "@/modules/dashboard/add-camp-form.config"
import {
  createCampRecord,
  fetchCampById,
  getInitialCamps,
} from "@/modules/camp/services/camp-service"

type CampContextValue = {
  camps: Camp[]
  addCamp: (values: AddCampFormValues) => Camp
  getCampById: (campId: string) => Promise<Camp>
}

const CampContext = createContext<CampContextValue | null>(null)

export function CampProvider({ children }: { children: ReactNode }) {
  const [camps, setCamps] = useState<Camp[]>(getInitialCamps)

  const addCamp = useCallback((values: AddCampFormValues) => {
    const camp = createCampRecord(values)
    setCamps((current) => [camp, ...current])
    return camp
  }, [])

  const getCampById = useCallback(
    (campId: string) => fetchCampById(camps, campId),
    [camps],
  )

  const value = useMemo(
    () => ({
      camps,
      addCamp,
      getCampById,
    }),
    [addCamp, camps, getCampById],
  )

  return <CampContext.Provider value={value}>{children}</CampContext.Provider>
}

export function useCampContext() {
  const context = useContext(CampContext)

  if (!context) {
    throw new Error("useCampContext must be used within CampProvider")
  }

  return context
}
