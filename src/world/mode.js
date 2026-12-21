import { createContext, useContext } from 'react'

/**
 * Whether the 3D world is running. When it isn't (no WebGL, or it failed), sections
 * fall back to their plain-HTML presentation — the same content, nothing hidden.
 */
export const WorldContext = createContext({ live: false })
export const useWorld = () => useContext(WorldContext)
