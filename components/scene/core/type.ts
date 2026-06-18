export type SceneStatus = {
  type: "idle" | "loading" | "success" | "error";
  message: string;
  progress?: number;
};

export type ThreeSceneProps = {
  modelUrl: string;
  accentColor: string;
  autoRotate: boolean;
  scale: number;
  onStatusChange: (status: SceneStatus) => void;
};