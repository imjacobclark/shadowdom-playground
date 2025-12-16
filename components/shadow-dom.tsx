
import { Button } from "./ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";

import "../app/globals.css";

import { useEffect, useRef } from "react";
import { createRoot, Root } from "react-dom/client";

export const ShadowHost = () => {
    const hostRef = useRef<HTMLDivElement>(null);
    const rootRef = useRef<Root | null>(null);

    useEffect(() => {
        const host = hostRef.current;

        if(!host) return;

        if(!host.shadowRoot) {
            const shadowRoot = host.attachShadow({mode: "open"});

            const container = document.createElement("div");
            shadowRoot.appendChild(container);
            
            rootRef.current = createRoot(container);
            rootRef.current.render(<ShadowApp/>)
        }

        return () => {
            rootRef.current?.unmount();
            rootRef.current = null;
        }
    }, [])

    return <div ref={hostRef} />
}

export const ShadowApp = () => {
    return (
        <div className="flex flex-col gap-4">
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Fruits</SelectLabel>
                        <SelectItem value="apple">Apple</SelectItem>
                        <SelectItem value="banana">Banana</SelectItem>
                        <SelectItem value="blueberry">Blueberry</SelectItem>
                        <SelectItem value="grapes">Grapes</SelectItem>
                        <SelectItem value="pineapple">Pineapple</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Button className="cursor-pointer" onClick={() => alert("and then just touch me")}>Push Me</Button>
        </div>
    );
}