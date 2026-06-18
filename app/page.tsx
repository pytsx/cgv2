"use client";

import { GlbPlayground } from "@/components/glbPlayground";
import { ModelProvider } from "@/context/model";

export default function Page() {

  return (
    <main className="scene-grid grid h-screen w-screen overflow-hidden lg:grid-cols-[minmax(360px,420px)_1fr]">
      <ModelProvider>
        <GlbPlayground />
      </ModelProvider>
    </main>
  );
}
