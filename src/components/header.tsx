"use client";

import Link from "next/link";
import Image from "next/image";
import { ConnectionStatus } from "./connection-status";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-14 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/RightwareLogo.png"
            alt="Rightware"
            width={140}
            height={40}
            className="h-8 w-auto object-contain rounded-lg"
            priority
          />
          <span className="text-lg font-semibold text-foreground">
            Rightware Crypto
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <ConnectionStatus />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
