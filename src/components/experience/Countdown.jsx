import { useEffect, useMemo, useState } from "react";
import data from "@/config/birthdayData";

export default function Countdown() {
    const target = useMemo(
        () => new Date(`${data.birthday}T00:00:00`).getTime(),
        []
    );
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);

    const diff = target - now;
    const isToday = diff <= 0 && now < target + 86400000;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const units = [
        [days, data.countdown.units.days],
        [hours, data.countdown.units.hours],
        [minutes, data.countdown.units.minutes],
        [seconds, data.countdown.units.seconds],
    ];

    return (
        <div data-testid="countdown">
            <p className="text-xs tracking-[0.35em] uppercase text-[#E5D3B3]">
                {data.countdown.dateLabel}
            </p>
            <p className="mt-3 text-sm text-[#D9D2C5] max-w-xs mx-auto leading-relaxed">
                {data.countdown.subtitle}
            </p>

            {isToday ? (
                <p
                    className="mt-7 font-display text-3xl text-gradient-gold"
                    data-testid="countdown-today"
                >
                    {data.countdown.todayLabel}
                </p>
            ) : diff > 0 ? (
                <div className="mt-7 flex justify-center gap-3" data-testid="countdown-units">
                    {units.map(([value, label]) => (
                        <div
                            key={label}
                            className="glass rounded-2xl w-[4.2rem] py-3"
                            data-testid={`countdown-${label}`}
                        >
                            <p className="font-display text-2xl text-[#FDFBF7] leading-none">
                                {String(value).padStart(2, "0")}
                            </p>
                            <p className="mt-1.5 text-[9px] tracking-[0.25em] uppercase text-[#D9D2C5]/60">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <p
                    className="mt-7 font-display italic text-xl text-[#E5D3B3]"
                    data-testid="countdown-passed"
                >
                    {data.countdown.passedLabel}
                </p>
            )}
        </div>
    );
}
