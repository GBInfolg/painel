"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { IconeLoja } from "@/app/components/IconesLoja";

/* ------------------------------------------------------------------
   Slides do carrossel de propaganda do painel.
   Para incluir uma arte pronta (imagem), acrescente na lista SLIDES:
     { id: "minha-arte", tipo: "imagem", src: "/images/propaganda/arte.jpg",
       alt: "Descrição da arte", href: "https://..." }
   A imagem é mostrada inteira (sem corte) no lugar do card.
------------------------------------------------------------------ */

const WHATSAPP_GBINFO = "5587981718866";
const WHATSAPP_GBINFO_TEXTO = "(87) 9 8171-8866";

function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${WHATSAPP_GBINFO}?text=${encodeURIComponent(mensagem)}`;
}

type SlideCard = {
  id: string;
  tipo: "card";
  selo: string;
  titulo: ReactNode;
  texto: string;
  chamadas: string[];
  href: string;
  externo?: boolean;
  botao: string;
  contato?: { rotulo: string; mensagem: string };
  fundo: string;
  corSelo: string;
  visual: ReactNode;
};

type SlideImagem = {
  id: string;
  tipo: "imagem";
  src: string;
  alt: string;
  largura: number;
  altura: number;
  href?: string;
};

type Slide = SlideCard | SlideImagem;

/* ---------- visuais ---------- */

function VisualLojaVirtual() {
  return (
    <div className="relative pb-6 pr-6">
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
  );
}

/** Ilustração de um mapa de cotação (valores fictícios, só para ilustrar). */
function VisualCotacao() {
  const linhas: Array<{ produto: string; precos: [string, string, string]; melhor: 0 | 1 | 2 }> = [
    { produto: "Arroz 5 kg", precos: ["24,90", "23,40", "25,10"], melhor: 1 },
    { produto: "Óleo de soja 900 ml", precos: ["7,85", "8,10", "7,49"], melhor: 2 },
    { produto: "Café 500 g", precos: ["18,30", "19,90", "18,75"], melhor: 0 },
    { produto: "Açúcar 1 kg", precos: ["4,59", "4,35", "4,70"], melhor: 1 },
  ];
  return (
    <div className="relative pb-9 pr-4">
      <div className="overflow-hidden rounded-xl bg-white text-[11px] text-slate-700 shadow-2xl shadow-black/40 transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between bg-[#0b2149] px-3 py-2 text-white">
          <span className="font-bold">CotaWEB · Mapa de cotação</span>
          <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">3 fornecedores</span>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-1.5 text-left font-semibold">Produto</th>
              <th className="px-2 py-1.5 text-right font-semibold">Forn. A</th>
              <th className="px-2 py-1.5 text-right font-semibold">Forn. B</th>
              <th className="px-3 py-1.5 text-right font-semibold">Forn. C</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.produto} className="border-t border-slate-100">
                <td className="px-3 py-1.5 font-medium">{l.produto}</td>
                {l.precos.map((p, i) => (
                  <td key={i} className={`py-1.5 text-right ${i === 2 ? "px-3" : "px-2"}`}>
                    <span className={i === l.melhor ? "rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-700" : ""}>{p}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <span className="absolute bottom-0 right-0 flex animate-flutuar items-center gap-1.5 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-bold text-[#06142e] shadow-xl">
        <IconeLoja nome="check" className="h-3.5 w-3.5" />
        Melhor preço destacado
      </span>
    </div>
  );
}

/** Checklist de backup do gestor (ilustração). */
function VisualBackup() {
  const itens: Array<{ texto: string; detalhe: string; ok: boolean }> = [
    { texto: "Backup diário do sistema", detalhe: "Vendas, estoque, financeiro e notas", ok: true },
    { texto: "Cópia guardada fora da loja", detalhe: "Nuvem ou HD externo em outro local", ok: true },
    { texto: "Restauração testada", detalhe: "Conferir se a cópia abre de verdade", ok: true },
    { texto: "Último backup conferido hoje?", detalhe: "Quem confere é o gestor", ok: false },
  ];
  return (
    <div className="relative pb-9 pr-4">
      <div className="overflow-hidden rounded-xl bg-white text-slate-700 shadow-2xl shadow-black/40 transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
        <div className="flex items-center gap-2 bg-[#0b2149] px-3 py-2 text-xs text-white">
          <IconeLoja nome="banco" className="h-4 w-4 text-amber-300" />
          <span className="font-bold">Checklist do gestor · Backup</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {itens.map((i) => (
            <li key={i.texto} className={`flex items-center gap-3 px-3 py-2 ${i.ok ? "" : "bg-amber-50"}`}>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  i.ok ? "bg-emerald-100 text-emerald-700" : "bg-amber-400 text-[#06142e]"
                }`}
              >
                <IconeLoja nome={i.ok ? "check" : "alerta"} className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[12px] font-bold text-slate-800">{i.texto}</span>
                <span className="block text-[10px] text-slate-500">{i.detalhe}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <span className="absolute bottom-0 right-0 flex animate-flutuar items-center gap-1.5 rounded-xl bg-red-500 px-3 py-2 text-xs font-bold text-white shadow-xl">
        <IconeLoja nome="alerta" className="h-3.5 w-3.5" />
        Sem backup, sem recuperação
      </span>
    </div>
  );
}

/* ---------- conteúdo ---------- */

const SLIDES: Slide[] = [
  {
    id: "loja-virtual",
    tipo: "card",
    selo: "Novidade",
    titulo: (
      <>
        Loja Virtual <span className="text-[#f5b942]">NG3</span>
      </>
    ),
    texto: "Sua loja vendendo 24 horas por dia, com a cara da sua marca e integrada ao seu estoque.",
    chamadas: ["5% off no PIX", "3x sem juros", "Frete por CEP", "Feita para o celular"],
    href: "/loja-virtual",
    botao: "Conhecer a loja virtual",
    fundo: "from-[#0894c4] via-[#0b4f86] to-[#0b2149] border-[#6fc4e8]/40 shadow-[0_30px_80px_-20px_rgba(8,148,196,0.55)]",
    corSelo: "bg-[#f5b942] text-[#0b2149]",
    visual: <VisualLojaVirtual />,
  },
  {
    id: "cotaweb",
    tipo: "card",
    selo: "Cotação on-line",
    titulo: (
      <>
        Cota<span className="text-emerald-300">WEB</span>
      </>
    ),
    texto: "Cotação de produtos pela internet: envie aos seus fornecedores, receba os preços on-line e compare tudo lado a lado para comprar melhor.",
    chamadas: ["100% on-line", "Comparativo de preços", "Fornecedor responde pela web"],
    href: "https://cotaweb.gbinfosistemas.com.br",
    externo: true,
    botao: "Acessar o CotaWEB",
    contato: {
      rotulo: "Fale com a GBInfo - NG3",
      mensagem: "Olá! Vi o CotaWEB no painel e quero saber mais sobre o sistema de cotação on-line.",
    },
    fundo: "from-[#10b981] via-[#0f6b63] to-[#0b2149] border-emerald-300/40 shadow-[0_30px_80px_-20px_rgba(16,185,129,0.5)]",
    corSelo: "bg-emerald-300 text-[#06142e]",
    visual: <VisualCotacao />,
  },
  {
    id: "backup",
    tipo: "card",
    selo: "Atenção, gestor",
    titulo: (
      <>
        Backup é dever <span className="text-amber-300">do gestor</span>
      </>
    ),
    texto:
      "Os dados do seu comércio são patrimônio. Conferir o backup todo dia é responsabilidade do gestor: defeito, vírus ou roubo podem apagar anos de informação.",
    chamadas: ["Backup todos os dias", "Cópia fora da loja", "Teste a restauração"],
    href: linkWhatsApp("Olá! Vi o aviso de backup no painel e quero conferir se o backup da minha empresa está sendo feito corretamente."),
    externo: true,
    botao: "Conferir meu backup com a GBInfo",
    fundo: "from-[#b45309] via-[#9a3412] to-[#0b2149] border-amber-300/40 shadow-[0_30px_80px_-20px_rgba(217,119,6,0.5)]",
    corSelo: "bg-amber-300 text-[#06142e]",
    visual: <VisualBackup />,
  },
];

const INTERVALO_MS = 7000;

/* ---------- slides ---------- */

function ConteudoCard({ s, ativo }: { s: SlideCard; ativo: boolean }) {
  const tab = ativo ? 0 : -1;
  return (
    <div className={`@container group relative isolate h-full overflow-hidden rounded-3xl border bg-gradient-to-br p-6 transition duration-300 hover:shadow-[0_40px_90px_-20px_rgba(8,148,196,0.7)] sm:p-8 ${s.fundo}`}>
      {/* luzes e brilho */}
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-32 -left-16 -z-10 h-72 w-72 rounded-full bg-[#f5b942]/15 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 animate-brilho bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* link que cobre o card inteiro */}
      {s.externo ? (
        <a href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={tab} aria-label={s.botao} className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60" />
      ) : (
        <Link href={s.href} tabIndex={tab} aria-label={s.botao} className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60" />
      )}

      <div className="grid h-full items-center gap-6 @xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${s.corSelo}`}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
            </span>
            {s.selo}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl">{s.titulo}</h2>
          <p className="mt-3 text-base leading-relaxed text-white/85">{s.texto}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {s.chamadas.map((c) => (
              <li key={c} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0b2149] shadow-lg transition group-hover:gap-3">
              {s.botao}
              <IconeLoja nome={s.externo ? "externo" : "seta"} className="h-4 w-4" />
            </span>
            {s.contato && (
              <a
                href={linkWhatsApp(s.contato.mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={tab}
                className="relative z-20 inline-flex items-center gap-2.5 rounded-full bg-[#25d366] py-2 pl-3 pr-5 text-left text-[#06142e] shadow-lg ring-2 ring-white/70 transition hover:scale-[1.03] hover:brightness-110 focus-visible:outline-none focus-visible:ring-4"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06142e] text-[#25d366]">
                  <IconeLoja nome="conversa" className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-extrabold">{s.contato.rotulo}</span>
                  <span className="block text-xs font-semibold opacity-80">WhatsApp {WHATSAPP_GBINFO_TEXTO}</span>
                </span>
              </a>
            )}
          </div>
        </div>
        <div className="hidden min-w-0 @xl:block">{s.visual}</div>
      </div>
    </div>
  );
}

function ConteudoImagem({ s, ativo }: { s: SlideImagem; ativo: boolean }) {
  const img = (
    <Image src={s.src} alt={s.alt} width={s.largura} height={s.altura} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full rounded-3xl object-contain" />
  );
  if (!s.href) return <div className="flex h-full items-center justify-center">{img}</div>;
  const externo = /^https?:/i.test(s.href);
  return (
    <a href={s.href} tabIndex={ativo ? 0 : -1} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex h-full items-center justify-center rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60">
      {img}
    </a>
  );
}

/* ---------- carrossel ---------- */

export default function CarrosselPropaganda({ className = "" }: { className?: string }) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = SLIDES.length;
  const toqueInicio = useRef<number | null>(null);

  const irPara = useCallback((i: number) => setAtual(((i % total) + total) % total), [total]);

  // Troca automática; para quando o mouse/foco está no carrossel ou o usuário prefere menos movimento.
  useEffect(() => {
    if (pausado || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => irPara(atual + 1), INTERVALO_MS);
    return () => window.clearTimeout(t);
  }, [atual, pausado, total, irPara]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Novidades GBInfo - NG3"
      className={`relative ${className}`}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") irPara(atual + 1);
        if (e.key === "ArrowLeft") irPara(atual - 1);
      }}
      onTouchStart={(e) => (toqueInicio.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (toqueInicio.current === null) return;
        const dx = e.changedTouches[0].clientX - toqueInicio.current;
        if (Math.abs(dx) > 50) irPara(atual + (dx < 0 ? 1 : -1));
        toqueInicio.current = null;
      }}
    >
      {/* Todos os slides ocupam a mesma célula: a altura é a do maior, sem pular ao trocar */}
      <div className="grid">
        {SLIDES.map((s, i) => {
          const ativo = i === atual;
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={!ativo}
              inert={!ativo}
              className={`[grid-area:1/1] transition-all duration-700 ease-out ${
                ativo ? "z-10 translate-x-0 opacity-100" : `pointer-events-none opacity-0 ${i < atual ? "-translate-x-6" : "translate-x-6"}`
              }`}
            >
              {s.tipo === "card" ? <ConteudoCard s={s} ativo={ativo} /> : <ConteudoImagem s={s} ativo={ativo} />}
            </div>
          );
        })}
      </div>

      {total > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => irPara(atual - 1)}
            aria-label="Anterior"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-white/40 hover:text-white"
          >
            <IconeLoja nome="voltar" className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => irPara(i)}
                aria-label={`Ir para o slide ${i + 1}`}
                aria-current={i === atual}
                className="relative h-2 overflow-hidden rounded-full bg-white/20 transition-all duration-300"
                style={{ width: i === atual ? 40 : 8 }}
              >
                {i === atual && (
                  <span
                    key={`${atual}-${pausado}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-[#6fc4e8]"
                    style={{
                      width: pausado ? "100%" : undefined,
                      animation: pausado ? undefined : `progresso-slide ${INTERVALO_MS}ms linear forwards`,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => irPara(atual + 1)}
            aria-label="Próximo"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-white/40 hover:text-white"
          >
            <IconeLoja nome="seta" className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
