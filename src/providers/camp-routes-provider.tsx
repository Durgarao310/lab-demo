import {
  createContext,
  useContext,
  type ReactNode,
} from "react"
import {
  CAMP_MANAGEMENT_ROUTE_PATHS,
  type CampRoutePaths,
} from "@/modules/camp-management/routes"

const CampRoutesContext = createContext<CampRoutePaths>(CAMP_MANAGEMENT_ROUTE_PATHS)

export type CampRoutesProviderProps = {
  routes: CampRoutePaths
  children: ReactNode
}

export function CampRoutesProvider({ routes, children }: CampRoutesProviderProps) {
  return (
    <CampRoutesContext.Provider value={routes}>{children}</CampRoutesContext.Provider>
  )
}

export function useCampRoutes() {
  return useContext(CampRoutesContext)
}
