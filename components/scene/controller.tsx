"use client"
import { Rotate3d } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";

interface SceneControllerProps {
    autoRotate: boolean
    scale: number
    accentColor: string
    setAutoRotate: (v: boolean) => void
    setScale: (v: number) => void
    setAccentColor: (v: string) => void
}

const accentOptions = [
    { label: "Rosa", value: "#ec4899" },
    { label: "Ciano", value: "#22d3ee" },
    { label: "Verde", value: "#22c55e" },
    { label: "Âmbar", value: "#f59e0b" }
];

export const SceneController: React.FC<SceneControllerProps> = ({ autoRotate, scale, accentColor, setAutoRotate, setScale, setAccentColor }) => {

    return (
        <>
            <div className="grid grid-cols-2 gap-2">
                <Button variant={autoRotate ? "default" : "outline"} onClick={() => setAutoRotate(!autoRotate)}>
                    <Rotate3d className="h-4 w-4" />
                    Rotação
                </Button>
                <Button variant="outline" onClick={() => setScale(Number((scale + 0.1).toFixed(2)))}>
                    + Escala
                </Button>
            </div>

            <div className="space-y-2">
                <Label>Cor de destaque</Label>
                <div className="grid grid-cols-4 gap-2">
                    {accentOptions.map((option) => (
                        <button
                            key={option.value}
                            className={"h-10 rounded-md border border-border ring-offset-background transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"}
                            style={{ 
                                backgroundColor: option.value,
                                outline: option.value == accentColor ? "2px solid" : undefined,
                                outlineColor: option.value == accentColor ? option.value : undefined
                            }}
                            title={option.label}
                            onClick={() => setAccentColor(option.value)}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}