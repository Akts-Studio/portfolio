import * as React from "react";
import { Button, type ButtonProps } from "@/registry/akts/button/button";

/** Bağlantı düğmesi: akts UI Button'ın "fill" etkisi. asChild etkileri kapattığı için katmanı burada veriyoruz. */
export function Dugme({ href, children, tone }: { href: string; children: React.ReactNode; tone?: ButtonProps["tone"] }) {
  return (
    <Button asChild size="lg" tone={tone} className="akts-fx akts-fx-fill">
      <a href={href}><span aria-hidden className="akts-fx-layer" /><span className="akts-fx-label relative z-[2]">{children}</span></a>
    </Button>
  );
}
