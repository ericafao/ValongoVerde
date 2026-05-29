import { createContext, useContext, useState } from 'react'

const MunicipalityContext = createContext(null)

export function MunicipalityProvider({ children }) {
  const [selectedId, setSelectedId] = useState('all')

  return (
    <MunicipalityContext.Provider value={{ selectedId, setSelectedId }}>
      {children}
    </MunicipalityContext.Provider>
  )
}

export function useMunicipality() {
  const ctx = useContext(MunicipalityContext)
  if (!ctx) throw new Error('useMunicipality must be used within MunicipalityProvider')
  return ctx
}
