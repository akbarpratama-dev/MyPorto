'use client'
import {createContext,useContext,type ReactNode} from 'react'

const Indonesian = createContext(false)
export function LanguageProvider({id,children}:{id:boolean;children:ReactNode}){
  return <Indonesian.Provider value={id}>{children}</Indonesian.Provider>
}
export const useIndonesian = () => useContext(Indonesian)
