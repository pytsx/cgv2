"use client"

import { type SceneStatus } from "@/components/scene";
import React from "react"

interface ModelContextProps {
    modelUrl: string
    accentColor: string
    autoRotate: boolean
    scale: number
    status: SceneStatus

    setModelUrl: (v: string) => void
    setAccentColor: (v: string) => void
    setAutoRotate: (v: boolean) => void
    setScale: (v: number) => void
    setStatus: (v: SceneStatus) => void
}

const IDLE: SceneStatus = { type: "idle", message: "Cena pronta." }

const Context = React.createContext<ModelContextProps>({
    modelUrl: "",
    accentColor: "",
    autoRotate: true,
    scale: 1,
    status: IDLE,
    setModelUrl: () => null,
    setAccentColor: () => null,
    setAutoRotate: () => null,
    setScale: () => null,
    setStatus: () => null,
})

const SAMPLE_REMOTE_MODEL = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Duck/glTF-Binary/Duck.glb";
const LOCALMODEL = "/human.glb";

export const ModelProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const [modelUrl, setModelUrl] = React.useState<string>(LOCALMODEL);
    const [accentColor, setAccentColor] = React.useState<string>("#ec4899");
    const [autoRotate, setAutoRotate] = React.useState<boolean>(true);
    const [scale, setScale] = React.useState(1.05);
    const [status, setStatus] = React.useState<SceneStatus>(IDLE);


    return (
        <Context.Provider value={{
            modelUrl,
            accentColor,
            autoRotate,
            scale,
            status,
            setAccentColor,
            setAutoRotate,
            setModelUrl,
            setScale,
            setStatus

        }}>
            {children}
        </Context.Provider>
    )
}

export const useModel = () => {
    const context = React.useContext(Context)
    if (!context) {
        throw new Error("useModel só pode ser usado dentro do ModelProvider")
    }
    return context
}