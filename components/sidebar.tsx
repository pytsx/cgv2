"use client";


import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import { Gamepad2 } from "lucide-react";


type SidebarProps = {
    slots: {
        title: string
        content: React.ReactNode
        footer?: React.ReactNode
    }[]
}

export const Sidebar: React.FC<SidebarProps> = ({ slots }) => {

    return (
        <aside className="z-10 flex h-full flex-col gap-4 overflow-y-auto border-r border-border bg-background/75 p-5 backdrop-blur-xl">
            {slots.map(slot => (
                <Card key={slot.title}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Gamepad2 className="h-4 w-4" />
                            {slot.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 mt-3">
                        {slot.content}
                    </CardContent>
                    {slot.footer ? (
                        <CardFooter>
                            {slot.footer}
                        </CardFooter>
                    ) : <></>}
                </Card>
            ))}
        </aside>
    );
}
