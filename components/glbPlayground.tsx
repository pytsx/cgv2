"use client";

import { 
  ThreeScene, 
  SceneController, 
  ModelLoader, 
} from "@/components/scene";
import { Sidebar } from "@/components/sidebar";
import { useModel } from "@/context/model";


export const GlbPlayground = () => {
  const {
    accentColor,
    autoRotate,
    modelUrl,
    scale,
    setAccentColor,
    setAutoRotate,
    setModelUrl,
    setScale,
    setStatus,
    status
  } = useModel()

  return (
    <>
      <Sidebar
        slots={[
          {
            title: "Carregue o modelo",
            content: <ModelLoader
              defaultValue={modelUrl}
              setModelUrl={setModelUrl}
            />,
            footer: status.message
          },
          {
            title: "Controles da cena",
            content: <SceneController
              accentColor={accentColor}
              autoRotate={autoRotate}
              scale={scale}
              setAccentColor={setAccentColor}
              setAutoRotate={setAutoRotate}
              setScale={setScale}
            />
          }
        ]}
      />

      <section className="relative h-full min-h-0 overflow-hidden">
        <ThreeScene
          modelUrl={modelUrl}
          accentColor={accentColor}
          autoRotate={autoRotate}
          scale={scale}
          onStatusChange={setStatus}
        />
      </section>
    </>
  );
}
