import * as React from "react"
import * as THREE from "three";

import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { centerAndNormalize, prepareSceneForWeb, applyAccent } from "./actions";
import { ThreeSceneProps } from "./type";

export const InteractiveModel: React.FC<ThreeSceneProps> = ({ modelUrl, accentColor, autoRotate, scale, onStatusChange }) => {
    const groupRef = React.useRef<THREE.Group>(null);
    const [model, setModel] = React.useState<THREE.Group | null>(null);
    const [selected, setSelected] = React.useState(false);
    const [hovered, setHovered] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const loader = React.useMemo(() => {
        const instance = new GLTFLoader();
        instance.setCrossOrigin("anonymous");
        return instance;
    }, []);

    React.useEffect(() => {
        let cancelled = false;
        setModel(null);
        setError(null);
        setSelected(false);
        onStatusChange({ type: "loading", message: "Carregando modelo 3D..." });

        loader.load(
            modelUrl,
            (gltf) => {
                if (cancelled) return;

                const loadedScene = gltf.scene.clone(true);
                prepareSceneForWeb(loadedScene);
                centerAndNormalize(loadedScene);

                setModel(loadedScene);
                onStatusChange({ type: "success", message: "Modelo carregado com sucesso." });
            },
            (event) => {
                if (!event.total) return;
                const progress = Math.round((event.loaded / event.total) * 100);
                onStatusChange({ type: "loading", message: `Carregando modelo 3D... ${progress}%`, progress });
            },
            (loadError) => {
                if (cancelled) return;
                const message = loadError instanceof Error ? loadError.message : "Falha ao carregar modelo.";
                setError(message);
                onStatusChange({
                    type: "error",
                    message: "Erro ao carregar. Verifique URL direta, CORS e formato .glb/.gltf."
                });
            }
        );

        return () => {
            cancelled = true;
        };
    }, [loader, modelUrl, onStatusChange]);

    React.useEffect(() => {
        document.body.style.cursor = hovered ? "pointer" : "auto";
        return () => {
            document.body.style.cursor = "auto";
        };
    }, [hovered]);

    React.useEffect(() => {
        if (!model) return;
        applyAccent(model, accentColor, selected, hovered);
    }, [model, accentColor, selected, hovered]);

    React.useEffect(() => {
        function handleKeyboard(event: KeyboardEvent) {
            if (!groupRef.current) return;
            const step = event.shiftKey ? 0.28 : 0.14;
            const key = event.key.toLowerCase();

            if (key === "w" || key === "arrowup") groupRef.current.position.z -= step;
            if (key === "s" || key === "arrowdown") groupRef.current.position.z += step;
            if (key === "a" || key === "arrowleft") groupRef.current.position.x -= step;
            if (key === "d" || key === "arrowright") groupRef.current.position.x += step;
        }

        window.addEventListener("keydown", handleKeyboard);
        return () => window.removeEventListener("keydown", handleKeyboard);
    }, []);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        if (autoRotate) {
            groupRef.current.rotation.y += delta * (selected ? 0.9 : 0.45);
        }

        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
        const pulse = selected ? 1.08 + Math.sin(state.clock.elapsedTime * 4) * 0.035 : 1;
        groupRef.current.scale.setScalar(scale * pulse);
    });

    if (error) {
        return (
            <Html center>
                <div className="max-w-sm rounded-2xl border border-destructive/40 bg-background/90 p-4 text-center text-sm shadow-xl backdrop-blur-xl">
                    <strong className="text-destructive">Modelo não carregou.</strong>
                    <p className="mt-2 text-muted-foreground">
                        Use um link direto para .glb/.gltf com CORS liberado ou volte para o modelo local.
                    </p>
                </div>
            </Html>
        );
    }

    if (!model) {
        return (
            <Html center>
                <div className="rounded-2xl border border-border bg-background/80 px-4 py-3 text-sm shadow-xl backdrop-blur-xl">
                    Carregando GLB...
                </div>
            </Html>
        );
    }

    return (
        <group
            ref={groupRef}
            onClick={(event) => {
                event.stopPropagation();
                setSelected((value) => !value);
            }}
            onPointerOver={(event) => {
                event.stopPropagation();
                setHovered(true);
            }}
            onPointerOut={() => setHovered(false)}
        >
            <primitive object={model} />
            {selected ? (
                <mesh position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[1.1, 1.25, 96]} />
                    <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
                </mesh>
            ) : null}
        </group>
    );
}
