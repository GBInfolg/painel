import Image from "next/image";

/** Fogos: posição (em % do cartão), tamanho, cor e atraso de cada explosão. */
const FOGOS: Array<{ x: number; y: number; t: number; cor: string; atraso: number }> = [
  { x: 16, y: 20, t: 26, cor: "#f5c542", atraso: 0 },
  { x: 84, y: 16, t: 30, cor: "#6fc4e8", atraso: 1.1 },
  { x: 72, y: 40, t: 20, cor: "#ff7ab6", atraso: 2.2 },
  { x: 26, y: 44, t: 18, cor: "#ffffff", atraso: 3 },
  { x: 50, y: 10, t: 22, cor: "#ffd98a", atraso: 1.7 },
];

const RAIOS = 14;

function Fogo({ x, y, t, cor, atraso }: (typeof FOGOS)[number]) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute animate-explosao"
      style={{ left: `${x}%`, top: `${y}%`, width: `${t}cqw`, height: `${t}cqw`, marginLeft: `-${t / 2}cqw`, marginTop: `-${t / 2}cqw`, animationDelay: `${atraso}s` }}
    >
      {Array.from({ length: RAIOS }, (_, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-[20%] w-[4%] origin-top rounded-full"
          style={{
            transform: `rotate(${(360 / RAIOS) * i}deg) translateY(30%)`,
            background: `linear-gradient(to bottom, ${cor}, transparent)`,
            boxShadow: `0 0 6px ${cor}`,
          }}
        />
      ))}
    </div>
  );
}

/** Silhueta de cidade com janelas acesas, na base do cartão. */
function Cidade() {
  const predios = [
    [0, 62], [6, 48], [11, 70], [17, 55], [22, 80], [28, 60], [33, 74], [39, 50], [44, 66],
    [50, 85], [56, 58], [61, 72], [67, 52], [72, 78], [78, 60], [83, 68], [89, 50], [94, 64],
  ];
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[13%] w-full" aria-hidden>
      {predios.map(([x, h], i) => (
        <g key={i}>
          <rect x={x} y={40 - (h * 40) / 100} width={6.2} height={(h * 40) / 100} fill="#050d1f" />
          {Array.from({ length: Math.floor(h / 14) }, (_, j) => (
            <rect key={j} x={x + 1.6 + (j % 2) * 2} y={40 - (h * 40) / 100 + 3 + j * 4.5} width={1} height={1.4} fill={(i + j) % 3 === 0 ? "#f5c542" : "#6fc4e8"} opacity={0.7} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Cartão de Ano Novo NG3 | GBInfo, montado em código (escala junto com o tamanho do cartão). */
export default function CartaoAnoNovo({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Feliz Ano Novo! Feliz 2027. Obrigado pela parceria em 2026. NG3 e GBInfo Automação Comercial."
      className={`@container relative isolate aspect-[1206/1305] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_35%,#163a73_0%,#0b2149_45%,#050d1f_100%)] shadow-2xl shadow-black/50 ${className}`}
    >
      {/* céu estrelado */}
      <div aria-hidden className="absolute inset-0 -z-10 animate-cintilar opacity-70 [background-image:radial-gradient(1px_1px_at_10%_20%,white,transparent),radial-gradient(1px_1px_at_30%_65%,white,transparent),radial-gradient(1.5px_1.5px_at_55%_30%,white,transparent),radial-gradient(1px_1px_at_70%_75%,white,transparent),radial-gradient(1.5px_1.5px_at_88%_45%,white,transparent),radial-gradient(1px_1px_at_42%_88%,white,transparent),radial-gradient(1px_1px_at_92%_8%,white,transparent),radial-gradient(1px_1px_at_5%_80%,white,transparent)]" />
      {/* brilho dourado no horizonte */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,197,66,0.35),transparent_65%)]" />

      {FOGOS.map((f, i) => (
        <Fogo key={i} {...f} />
      ))}

      <div className="relative flex h-full flex-col items-center px-[6cqw] pt-[5cqw] text-center">
        <Image
          src="/images/logos-ng3-gbinfo.png"
          alt=""
          width={700}
          height={122}
          className="h-auto w-[62cqw] mix-blend-lighten [mask-image:linear-gradient(to_right,transparent,black_4%,black_93%,transparent)]"
        />

        <p className="mt-[3.5cqw] font-serif text-[9.5cqw] italic leading-none text-[#ffe9a8] [text-shadow:0_0_2cqw_rgba(245,197,66,0.6)]">
          Feliz Ano Novo!
        </p>

        <p className="mt-[1cqw] animate-brilho-texto bg-[linear-gradient(110deg,#b8860b_20%,#fff3c4_40%,#f5c542_50%,#b8860b_70%)] bg-[length:250%_100%] bg-clip-text text-[28cqw] font-black leading-[0.95] tracking-tight text-transparent [filter:drop-shadow(0_0.6cqw_1.5cqw_rgba(0,0,0,0.5))]">
          2027
        </p>

        <p className="mt-[2.5cqw] max-w-[78cqw] text-[3.7cqw] leading-snug text-white/90">
          Que o novo ano traga <b className="text-white">saúde, paz, grandes conquistas</b> e{" "}
          <b className="text-white">muito sucesso</b> para você e para o seu negócio.
        </p>

        {/* faixa */}
        <div className="relative mt-[4cqw] -rotate-2 rounded-[1.5cqw] bg-gradient-to-r from-[#8a5a00] via-[#d4a017] to-[#8a5a00] px-[6cqw] py-[2.2cqw] shadow-[0_1.5cqw_4cqw_-1cqw_rgba(0,0,0,0.6)] ring-[0.4cqw] ring-[#ffe9a8]/60">
          <p className="font-serif text-[4.6cqw] italic leading-tight text-white [text-shadow:0_0.3cqw_0.6cqw_rgba(0,0,0,0.4)]">
            Obrigado pela parceria em 2026!
          </p>
        </div>
      </div>

      <Cidade />
    </div>
  );
}
