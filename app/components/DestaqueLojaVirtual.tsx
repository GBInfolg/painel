import Image from "next/image";
import Link from "next/link";
import { IconeLoja } from "@/app/components/IconesLoja";

const CHAMADAS = ["5% off no PIX", "3x sem juros", "Frete por CEP", "Feita para o celular"];

/** Card de destaque do painel que leva à página da loja virtual. */
export default function DestaqueLojaVirtual({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/loja-virtual"
      aria-label="Conhecer a Loja Virtual NG3"
      className={`@container group relative isolate block overflow-hidden rounded-3xl border border-[#6fc4e8]/40 bg-gradient-to-br from-[#0894c4] via-[#0b4f86] to-[#0b2149] p-6 shadow-[0_30px_80px_-20px_rgba(8,148,196,0.55)] outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[0_40px_90px_-20px_rgba(8,148,196,0.75)] focus-visible:ring-4 focus-visible:ring-[#6fc4e8]/60 sm:p-8 ${className}`}
    >
      {/* luzes de fundo */}
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#6fc4e8]/30 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-32 -left-16 -z-10 h-72 w-72 rounded-full bg-[#f5b942]/15 blur-3xl" />
      {/* faixa de brilho */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 animate-brilho bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="grid items-center gap-6 @xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f5b942] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0b2149]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0b2149] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0b2149]" />
            </span>
            Novidade
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl">
            Loja Virtual <span className="text-[#f5b942]">NG3</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/85">
            Sua loja vendendo 24 horas por dia, com a cara da sua marca e integrada ao seu estoque.
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {CHAMADAS.map((c) => (
              <li key={c} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                {c}
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0b2149] shadow-lg transition group-hover:gap-3 group-hover:bg-[#f5b942]">
            Conhecer a loja virtual
            <IconeLoja nome="seta" className="h-4 w-4" />
          </span>
        </div>

        {/* vitrine: computador + celular */}
        <div className="relative hidden min-w-0 pb-6 pr-6 @xl:block">
          <div className="overflow-hidden rounded-xl border border-white/20 bg-white shadow-2xl shadow-black/40 transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
            <div className="flex h-5 items-center gap-1 bg-slate-100 px-2">
              <i className="h-1.5 w-1.5 rounded-full bg-red-400" />
              <i className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <Image src="/images/loja/home.jpg" alt="" width={1440} height={900} sizes="420px" className="h-auto w-full" />
          </div>
          <div className="absolute bottom-0 right-0 w-[30%] animate-flutuar overflow-hidden rounded-[18px] border-[5px] border-[#0b2149] bg-black shadow-2xl shadow-black/50">
            <Image src="/images/loja/mobile.jpg" alt="" width={780} height={1688} sizes="140px" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </Link>
  );
}
