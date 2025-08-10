import { useState, useEffect } from "react";
import { Card } from "./card";

export type Advice = {
  slip: {
    id: number;
    advice: string;
  };
};

export default async function Home() {
  const res = await fetch("https://api.adviceslip.com/advice", { next: { revalidate: 0 } });
  const advice: Advice = await res.json();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <Card advice={advice} />
    </main>
  );
}
