"use client";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


import { ShadowApp, ShadowHost } from "@/components/shadow-dom";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <main>
        <ShadowHost />
      </main>
    </div>
  );
}
