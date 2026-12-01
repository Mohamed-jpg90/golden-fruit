    "use client";

    import { useEffect, useState } from "react";
    import { cn } from "@/lib/utils";

    const MIN_TIME = 1800; // minimum time the loader stays (ms)
    const EXIT_TIME = 1000; // must be >= slide duration + delay below

    // Replace the emojis with images later, e.g.:
    // <Image src="/images/products/orange.webp" alt="" width={64} height={64} />
    const fruits = [
    { emoji: "🍊", delay: "0s" },
    { emoji: "🍓", delay: "0.15s" },
    { emoji: "🍋", delay: "0.3s" },
    ];

    export default function Preloader() {
    const [leaving, setLeaving] = useState(false);
    const [done, setDone] = useState(false);

    // 1) Wait for the page to load AND the minimum time, then start leaving
    useEffect(() => {
        document.body.style.overflow = "hidden";

        const minTime = new Promise((resolve) => setTimeout(resolve, MIN_TIME));
        const pageLoaded = new Promise((resolve) => {
        if (document.readyState === "complete") resolve();
        else window.addEventListener("load", resolve, { once: true });
        });

        Promise.all([minTime, pageLoaded]).then(() => setLeaving(true));

        return () => {
        document.body.style.overflow = "";
        };
    }, []);

    // 2) After the slide-down finishes, remove the loader from the DOM
    useEffect(() => {
        if (!leaving) return;
        const t = setTimeout(() => {
        document.body.style.overflow = "";
        setDone(true);
        }, EXIT_TIME);
        return () => clearTimeout(t);
    }, [leaving]);

    if (done) return null;

    return (
        <div className="fixed inset-0 z-[100]" aria-hidden="true">
        {/* Back panel (gold) - slides down slightly after the front one */}
        <div
            className={cn(
            "absolute inset-0 bg-gold transition-transform duration-700 ease-in-out delay-150",
            leaving ? "translate-y-full" : "translate-y-0"
            )}
        />

        {/* Front panel - slides from top to bottom when loading is finished */}
        <div
            className={cn(
            "absolute inset-0 grid place-items-center bg-page transition-transform duration-700 ease-in-out",
            leaving ? "translate-y-full" : "translate-y-0"
            )}
        >
            <div
            className={cn(
                "flex flex-col items-center gap-8 transition-opacity duration-300",
                leaving && "opacity-0"
            )}
            >
            {/* Jumping fruits */}
            <div className="flex items-end gap-6">
                {fruits.map((f) => (
                <div key={f.emoji} className="flex flex-col items-center">
                    <span
                    className="fruit-jump block text-6xl md:text-7xl"
                    style={{ animationDelay: f.delay }}
                    >
                    {f.emoji}
                    </span>
                    <span
                    className="fruit-shadow mt-2 block h-2 w-12 rounded-full bg-heading"
                    style={{ animationDelay: f.delay }}
                    />
                </div>
                ))}
            </div>

            <p className="text-sm font-medium tracking-[0.3em] text-gold-text uppercase">
                Golden Fruit
            </p>
            </div>
        </div>
        </div>
    );
    }