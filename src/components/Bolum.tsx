import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useGorunur } from "@/lib/site";

/** Bölüm başı: numara ve etiket ince çizginin üstünde, altında büyük başlık ve kısa açıklama. */
export function BolumBasi({ no, etiket, baslik, id, children, className }: { no: string; etiket: string; baslik: React.ReactNode; id: string; children?: React.ReactNode; className?: string }) {
  const [ref, gor] = useGorunur<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("bolum-bas yuksel", className)} data-in={gor || undefined}>
      <p className="bolum-etiket"><span>{no}</span>{etiket}</p>
      <h2 id={id}>{baslik}</h2>
      {children && <p className="bolum-giris">{children}</p>}
    </div>
  );
}

/** Ekrana girince bir kez yükselen kap. */
export function Yuksel({ as: Tag = "div", className, gecik = 0, children, ...p }: { as?: React.ElementType; className?: string; gecik?: number; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const [ref, gor] = useGorunur<HTMLElement>();
  return <Tag ref={ref} className={cn("yuksel", className)} data-in={gor || undefined} style={{ "--d": `${gecik}ms` } as React.CSSProperties} {...p}>{children}</Tag>;
}
