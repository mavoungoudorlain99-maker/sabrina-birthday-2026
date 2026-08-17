import { useEffect } from "react";

const COLORS = ["#F2C4CE", "#E8B4B8", "#E5D3B3", "#D4AF37"];

export default function TouchHearts() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let count = 0;

        const onDown = (e) => {
            if (e.target.closest("button, a, input, [data-no-hearts]")) return;
            if (count > 22) return;
            const n = 3 + Math.floor(Math.random() * 2);
            for (let i = 0; i < n; i++) {
                count++;
                const el = document.createElement("span");
                el.textContent = "❤";
                el.className = "touch-heart";
                el.style.left = `${e.clientX + (Math.random() - 0.5) * 44}px`;
                el.style.top = `${e.clientY + (Math.random() - 0.5) * 24}px`;
                el.style.fontSize = `${9 + Math.random() * 11}px`;
                el.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
                el.style.setProperty("--dx", `${(Math.random() - 0.5) * 60}px`);
                document.body.appendChild(el);
                setTimeout(() => {
                    el.remove();
                    count--;
                }, 1650);
            }
        };

        window.addEventListener("pointerdown", onDown);
        return () => window.removeEventListener("pointerdown", onDown);
    }, []);

    return null;
}
