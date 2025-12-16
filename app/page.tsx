"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <main>
        <Button className="cursor-pointer" onClick={() => alert("and then just touch me")}>Push Me</Button>
      </main>
    </div>
  );
}
