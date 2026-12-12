"use client";

import { useRef, useState } from "react";

interface Bar {
  o: number;
  c: number;
  h: number;
  l: number;
}

function generateCandles() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = 34;
  const width = 600;
  const height = 420;
  const cw = width / count;

  let price = 250;
  const bars: Bar[] = [];
  for (let i = 0; i < count; i++) {
    const drift = i > 20 ? -5 : 1.2;
    const o = price;
    const c = o + drift + (rnd() - 0.5) * 22;
    bars.push({
      o,
      c,
      h: Math.max(o, c) + rnd() * 10,
      l: Math.min(o, c) - rnd() * 10,
    });
    price = c;
  }

  const ys = bars.flatMap((b) => [b.h, b.l]);
  const mx = Math.max(...ys);
  const mn = Math.min(...ys);
  const y = (v: number) => 70 + ((mx - v) / (mx - mn)) * (height - 190);
  const lastY = y(bars[count - 1].c);

  return { bars, cw, width, height, y, lastY };
}

const CHART_DATA = generateCandles();

export function InteractiveChart({ brand }: { brand: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const { bars, cw, width, height, y, lastY } = CHART_DATA;
  const lastX = (bars.length - 1) * cw + cw / 2;

  return (
    <div
      ref={cardRef}
      className="chart"
      aria-label="Sample gold chart with a signal"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active
          ? "transform 0.12s ease-out, box-shadow 0.25s ease"
          : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
      }}
    >
      <div
        className="chart-glow"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(217, 169, 58, 0.18), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      <div className="sym">
        <b>XAU/USD</b> · 15m <span className="live-dot" aria-hidden="true" />
      </div>

      <svg
        className="candles"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9a93a" stopOpacity=".18" />
            <stop offset="1" stopColor="#d9a93a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y={lastY} width={width} height={height} fill="url(#fade)" />
        {[1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1="0"
            x2={width}
            y1={i * 70}
            y2={i * 70}
            stroke="#0e2a2312"
          />
        ))}
        <line
          x1="0"
          x2={width}
          y1={lastY}
          y2={lastY}
          stroke="#d9a93a"
          strokeDasharray="5 6"
          opacity=".7"
        />
        {bars.map((b, i) => {
          const x = i * cw + cw / 2;
          const up = b.c >= b.o;
          const col = up ? "#3fbf8a" : "#e5654f";
          const top = y(Math.max(b.o, b.c));
          const hgt = Math.max(2, Math.abs(y(b.o) - y(b.c)));
          return (
            <g
              key={i}
              className="candle-bar"
              style={{ animationDelay: `${i * 18}ms` }}
            >
              <line
                x1={x}
                x2={x}
                y1={y(b.h)}
                y2={y(b.l)}
                stroke={col}
                strokeWidth="1.5"
              />
              <rect
                x={x - cw * 0.32}
                y={top}
                width={cw * 0.64}
                height={hgt}
                rx="1.5"
                fill={col}
              />
            </g>
          );
        })}
        <circle
          cx={lastX}
          cy={lastY}
          r="5"
          fill="#d9a93a"
          className="price-pulse"
        />
      </svg>

      <div
        className="ticket"
        style={{
          transform: tilt.active
            ? `translate3d(${tilt.ry * 1.1}px, ${-tilt.rx * 1.1}px, 24px)`
            : undefined,
          transition: tilt.active
            ? "transform 0.14s ease-out"
            : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="hd">
          <i>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#fff"
              aria-hidden="true"
            >
              <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z" />
            </svg>
          </i>
          <span className="brand">{brand}</span> · VIP
        </div>
        <div className="side">BUY XAU/USD</div>
        <table>
          <tbody>
            <tr>
              <td>Entry zone</td>
              <td>2,642 – 2,645</td>
            </tr>
            <tr>
              <td>Stop-loss</td>
              <td>2,636</td>
            </tr>
            <tr>
              <td>Target 1</td>
              <td>2,652</td>
            </tr>
            <tr>
              <td>Target 2</td>
              <td>2,660</td>
            </tr>
          </tbody>
        </table>
        <small>Example of the signal format, not a live trade.</small>
      </div>
    </div>
  );
}
