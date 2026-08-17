import { useEffect, useRef } from "react";

const PALETTE = ["255,255,255", "242,196,206", "229,211,179", "232,180,184"];

export default function StarfieldCanvas() {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext("2d");
        const DPR = Math.min(window.devicePixelRatio || 1, 2);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let w = 0;
        let h = 0;
        let raf;
        let stars = [];
        let dust = [];
        let meteors = [];
        let meteorTimer = 300;

        const resize = () => {
            w = canvas.clientWidth;
            h = canvas.clientHeight;
            canvas.width = w * DPR;
            canvas.height = h * DPR;
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
            const count = Math.floor((w * h) / 8500);
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.4 + 0.3,
                c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
                p: Math.random() * Math.PI * 2,
                s: 0.5 + Math.random() * 1.5,
                depth: 0.2 + Math.random() * 0.8,
            }));
            dust = Array.from({ length: Math.floor(count / 6) }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2 + 0.8,
                vy: -(0.05 + Math.random() * 0.15),
                vx: (Math.random() - 0.5) * 0.05,
                p: Math.random() * Math.PI * 2,
            }));
        };

        const drawScene = (dt) => {
            ctx.clearRect(0, 0, w, h);
            const scroll = window.scrollY || 0;

            for (const st of stars) {
                st.p += 0.02 * st.s * dt;
                const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(st.p));
                let y = (st.y - scroll * 0.08 * st.depth) % h;
                if (y < 0) y += h;
                ctx.beginPath();
                ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${st.c},${a})`;
                ctx.fill();
            }

            for (const d of dust) {
                d.y += d.vy * dt;
                d.x += d.vx * dt;
                d.p += 0.02 * dt;
                if (d.y < -4) {
                    d.y = h + 4;
                    d.x = Math.random() * w;
                }
                const a = 0.2 + 0.3 * (0.5 + 0.5 * Math.sin(d.p));
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${a})`;
                ctx.shadowColor = "rgba(212,175,55,0.8)";
                ctx.shadowBlur = 6;
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            meteorTimer -= dt * 16.7;
            if (meteorTimer <= 0 && meteors.length < 2) {
                meteors.push({
                    x: Math.random() * w * 0.8 + w * 0.1,
                    y: Math.random() * h * 0.3,
                    vx: 4 + Math.random() * 3,
                    vy: 2 + Math.random() * 1.5,
                    life: 1,
                });
                meteorTimer = 4500 + Math.random() * 6000;
            }
            for (let i = meteors.length - 1; i >= 0; i--) {
                const m = meteors[i];
                m.x += m.vx * dt;
                m.y += m.vy * dt;
                m.life -= 0.012 * dt;
                if (m.life <= 0 || m.x > w + 120) {
                    meteors.splice(i, 1);
                    continue;
                }
                const grad = ctx.createLinearGradient(
                    m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14
                );
                grad.addColorStop(0, `rgba(253,251,247,${0.8 * m.life})`);
                grad.addColorStop(1, "rgba(253,251,247,0)");
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(m.x, m.y);
                ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
                ctx.stroke();
            }
        };

        let last = 0;
        const frame = (t) => {
            const dt = Math.min((t - last) / 16.7, 3) || 1;
            last = t;
            drawScene(dt);
            raf = requestAnimationFrame(frame);
        };

        resize();
        window.addEventListener("resize", resize);
        if (reduce) {
            drawScene(1);
        } else {
            raf = requestAnimationFrame(frame);
        }
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={ref}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            aria-hidden="true"
            data-testid="starfield-canvas"
        />
    );
}
