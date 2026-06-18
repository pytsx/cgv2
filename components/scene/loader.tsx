"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


interface LoadModel {
    defaultValue: string
    setModelUrl: (v: string) => void
}

export const ModelLoader: React.FC<LoadModel> = ({ setModelUrl, defaultValue }) => {
    const [urlDraft, setUrlDraft] = React.useState<string>(defaultValue);

    function loadExternalUrl() {
        const cleanedUrl = urlDraft.trim();
        if (!cleanedUrl) return;
        setModelUrl(cleanedUrl);
    }

    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="model-url">URL do modelo</Label>
                <Input
                    id="model-url"
                    value={urlDraft}
                    onChange={(event) => setUrlDraft(event.target.value)}
                    placeholder="https://.../modelo.glb"
                />
            </div>
            <Button className="w-full" onClick={loadExternalUrl}>Carregar URL</Button>
        </>
    )
}