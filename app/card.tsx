"use client";

import { useState } from "react";
import Image from "next/image";
import dividerMobile from "../public/images/pattern-divider-mobile.svg";
import dividerDesktop from "../public/images/pattern-divider-desktop.svg";
import dice from "../public/images/icon-dice.svg";
import { Advice } from "./page";

export const Card = ({ advice: initialAdvice }: { advice: Advice }) => {
  const [advice, setAdvice] = useState<Advice>(initialAdvice);

  const handleNewAdvice = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data: Advice = await res.json();
      setAdvice(data);
    } catch (error) {
      console.error("Error fetching advice:", error);
    }
  };

  return (
    <div className="relative flex w-full max-w-sm flex-col items-center justify-center gap-y-4 rounded-lg bg-blue-900 px-8 pt-8 pb-16 text-center shadow-lg md:max-w-lg md:gap-y-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-green-300">
        ADVICE #{advice.slip.id}
      </p>
      <p className="text-quote font-bold text-blue-200">{advice.slip.advice}</p>
      <Image src={dividerMobile} alt="divider" className="md:hidden" />
      <Image src={dividerDesktop} alt="divider" className="hidden md:block" />
      <button
        type="button"
        onClick={handleNewAdvice}
        className="absolute bottom-0 translate-y-1/2 bg-green-300 p-5 rounded-full transition duration-200 ease-in-out hover:shadow-[0_0_30px_hsl(150,100%,66%)] hover:cursor-pointer"
      >
        <Image src={dice} alt="dice" />
      </button>
    </div>
  );
};
