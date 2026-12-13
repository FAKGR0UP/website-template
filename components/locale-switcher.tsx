"use client";

import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALES, localeNames, type Locale } from "@/lib/i18n";

/**
 * Where to send the reader for locale `l`: the page's own translation when it
 * has one (listed in its hreflang alternates, which only name translations
 * that exist), otherwise that locale's homepage rather than a 404.
 */
function translatedPath(l: Locale): string {
  const link = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${l}"]`,
  );
  if (!link) return `/${l}`;
  const url = new URL(link.href);
  return url.pathname + url.search;
}

export function LocaleSwitcher({ current }: { current: Locale }) {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Change language"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <Languages className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALES.map((l) => (
          <DropdownMenuItem
            key={l}
            disabled={l === current}
            onClick={() => router.push(translatedPath(l))}
          >
            {localeNames[l]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
