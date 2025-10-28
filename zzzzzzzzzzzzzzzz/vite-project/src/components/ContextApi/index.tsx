import React,{ Children, createContext, useContext } from "react"
import { use } from "react";

export const BioContext= createContext();

export const BioProvider=({children})=>{
    const myName="dheer"
    const myAge=30
    return <BioContext.Provider value={ {myName,myAge}}>{children}</BioContext.Provider>
}


//custom hooks   to avoid calling multiple context in pages
export const useBioContext=()=>{
    // const context= useContext(BioContext)
     const context= use(BioContext)
    return context
}


