"use client";
import { useEffect, useRef } from "react";

export default function WorldMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let game: { destroy: (removeCanvas: boolean, noReturn?: boolean) => void } | null = null;
    let isMounted = true;

    const setup = async () => {
      const Phaser = await import("phaser");
      if (!isMounted || !ref.current) return;

      game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: ref.current,
        width: 880,
        height: 420,
        backgroundColor: "#07090F",
        scene: {
          create: function () {
            this.add.rectangle(440, 210, 860, 400, 0x2b2315).setStrokeStyle(3, 0xc9922a);
            this.add.circle(440, 210, 50, 0x7d6a3b);
            this.add.text(395, 200, "Masjid", { color: "#f2ead6" });
            const roads = [
              [440, 210, 230, 130],
              [440, 210, 670, 160],
              [440, 210, 250, 300],
              [440, 210, 670, 300],
            ];
            roads.forEach(([x1, y1, x2, y2]) =>
              this.add.line(0, 0, x1, y1, x2, y2, 0xc9922a).setLineWidth(2)
            );
            this.add.text(40, 20, "Top-down stylised Arabian peninsula map", { color: "#f0d060" });
          },
        },
      });
    };

    setup();

    return () => {
      isMounted = false;
      game?.destroy(true);
    };
  }, []);

  return <div className="overflow-hidden rounded-lg border border-gold/40" ref={ref} />;
}
