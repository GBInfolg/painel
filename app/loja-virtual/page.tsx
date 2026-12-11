import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconeLoja } from "@/app/components/IconesLoja";

export const metadata: Metadata = {
  title: "Loja Virtual NG3 | Portfólio e proposta",
  description: "Lojas virtuais completas para moda, calçados e acessórios: PIX, parcelamento, frete por CEP e experiência de compra pensada para o celular.",
};

const LOJA_NO_AR = "https://ng3ljvirtual.vercel.app/";
const WHATSAPP =
  "https://wa.me/5587981718866?text=Ol%C3%A1!%20Vi%20o%20portf%C3%B3lio%20da%20loja%20virtual%20e%20quero%20uma%20proposta.";

const NUMEROS = [
  { valor: "3.888", texto: "peças no catálogo do case Autêntica" },
  { valor: "4", texto: "departamentos: feminino, masculino, calçados e acessórios" },
  { valor: "5%", texto: "de desconto automático no PIX" },
  { valor: "3x", texto: "sem juros no cartão, calculado em cada produto" },
];

const RECURSOS = [
  { icone: "catalogo", titulo: "Catálogo ilimitado", texto: "Departamentos, subcategorias, marcas e variações de cor e tamanho por produto." },
  { icone: "busca", titulo: "Busca e filtros", texto: "Busca por nome, filtros por tipo, tamanho e preço, e \"buscar similares\"." },
  { icone: "cartao", titulo: "PIX e parcelamento", texto: "Desconto no PIX e parcelas sem juros calculadas automaticamente." },
  { icone: "frete", titulo: "Frete por CEP", texto: "Cálculo de entrega na página do produto e opção de retirada na loja física." },
  { icone: "cliente", titulo: "Conta do cliente", texto: "Login, histórico de pedidos, solicitação de trocas e lista de favoritos." },
  { icone: "estrela", titulo: "Avaliações", texto: "Clientes avaliam as peças com estrelas, o que gera confiança para quem chega." },
  { icone: "etiqueta", titulo: "Campanhas e vitrines", texto: "Banners rotativos, novidades, ofertas, presentes por faixa de preço e mais vendidos." },
  { icone: "conversa", titulo: "WhatsApp e Instagram", texto: "Compartilhar produto no WhatsApp e ligação direta com as redes da loja." },
  { icone: "escudo", titulo: "LGPD em dia", texto: "Aviso de cookies com escolha do cliente e política de privacidade publicada." },
];

type Item = { texto: React.ReactNode; incluso?: boolean };
type Plano = {
  rotulo: string;
  titulo: string;
  descricao: string;
  preco: string;
  sufixo?: string;
  nota?: string;
  destaque?: string;
  itens: Item[];
};

const IMPLANTACAO: Plano[] = [
  {
    rotulo: "Opção 1",
    titulo: "Imagens por conta da loja",
    descricao: "Sua equipe fotografa as peças seguindo o nosso guia de fotos. Nós organizamos e publicamos.",
    preco: "R$ 4.900",
    nota: "R$ 4.500 à vista no PIX ou 3x de R$ 1.633,33",
    itens: [
      { texto: "Loja completa com todos os recursos do portfólio" },
      { texto: "Identidade visual da sua marca (logo, cores, banners iniciais)" },
      { texto: "Importação de todo o catálogo (produtos, preços, cores e tamanhos)" },
      { texto: "Configuração de PIX, cartão e frete" },
      { texto: "Domínio próprio com cadeado de segurança (SSL)" },
      { texto: "Guia de fotos para padronizar as imagens da equipe" },
      { texto: "Publicação e vinculação das fotos enviadas pela loja" },
      { texto: "Treinamento da equipe e 30 dias de suporte prioritário" },
      { texto: "Produção e tratamento das fotos", incluso: false },
    ],
  },
  {
    rotulo: "Opção 2",
    titulo: "Imagens por conta da NG3",
    descricao: "Nós fotografamos e tratamos as peças. A loja já estreia com vitrine profissional.",
    preco: "R$ 7.900",
    nota: "R$ 7.500 à vista no PIX ou 6x de R$ 1.316,67",
    destaque: "Mais indicado",
    itens: [
      { texto: "Tudo da Opção 1" },
      { texto: <>Pacote de lançamento: <b>400 produtos</b> fotografados</> },
      { texto: "Até 3 fotos por produto (frente, costas e detalhe)" },
      { texto: "Recorte, fundo padronizado e ajuste de cor" },
      { texto: "Imagens otimizadas para carregar rápido no celular" },
      { texto: "Fotos para os banners das campanhas de lançamento" },
      { texto: <>Produto extra além dos 400: <b>R$ 9 por produto</b></> },
    ],
  },
];

const MENSALIDADE: Plano[] = [
  {
    rotulo: "Essencial",
    titulo: "A loja no ar e segura",
    descricao: "Para quem cadastra os próprios produtos.",
    preco: "R$ 349",
    sufixo: "/mês",
    itens: [
      { texto: "Hospedagem, banco de dados e SSL" },
      { texto: "Backup diário e monitoramento" },
      { texto: "Atualizações de segurança" },
      { texto: "Suporte por WhatsApp em horário comercial" },
      { texto: "Até 2 horas de ajustes por mês" },
      { texto: "Cadastro de produtos pela NG3", incluso: false },
      { texto: "Banners de campanha", incluso: false },
    ],
  },
  {
    rotulo: "Profissional",
    titulo: "A NG3 cuida da vitrine",
    descricao: "Para manter a loja sempre com novidades.",
    preco: "R$ 597",
    sufixo: "/mês",
    destaque: "Mais escolhido",
    itens: [
      { texto: "Tudo do Essencial" },
      { texto: "Cadastro de até 80 produtos novos por mês" },
      { texto: "Tratamento das fotos enviadas pela loja" },
      { texto: "2 banners de campanha por mês" },
      { texto: "Relatório mensal de vendas e acessos" },
      { texto: "Até 5 horas de ajustes por mês" },
    ],
  },
  {
    rotulo: "Completo",
    titulo: "Loja virtual terceirizada",
    descricao: "Para quem quer o online rodando sem ocupar a equipe.",
    preco: "R$ 997",
    sufixo: "/mês",
    itens: [
      { texto: "Tudo do Profissional" },
      { texto: "Até 200 produtos por mês, com sessão de fotos na loja" },
      { texto: "4 banners e vitrines sazonais por mês" },
      { texto: "Catálogo para Instagram e Google" },
      { texto: "Reunião mensal de resultados" },
      { texto: "Até 10 horas de ajustes por mês" },
    ],
  },
];

const IMAGEM_AVULSA = [
  { servico: "Tratamento de fotos enviadas pela loja (recorte, fundo e cor)", valor: "R$ 4 / foto" },
  { servico: "Produção completa na loja (até 3 fotos por produto)", valor: "R$ 9 / produto" },
  { servico: "Banner de campanha (desktop + celular)", valor: "R$ 80 / banner" },
];

const NAO_INCLUSO = [
  "Taxas da operadora de pagamento (PIX e cartão), cobradas pela operadora direto da loja",
  "Custo do frete (Correios ou transportadora)",
  "Registro anual do domínio .com.br",
  "Verba de anúncios pagos (Instagram, Google)",
  "Novas funcionalidades fora do escopo, sob orçamento",
];

const CONDICOES = [
  "Prazo de implantação: 20 a 30 dias úteis após envio do catálogo",
  "Mensalidade começa a contar no lançamento da loja",
  "Contrato mínimo de 12 meses, reajuste anual pelo IPCA",
  "Troca de plano a qualquer momento",
  "Proposta válida por 15 dias",
];

const ETAPAS = [
  { titulo: "Briefing", texto: "Conversamos sobre a loja, marcas, público e formas de entrega." },
  { titulo: "Identidade e catálogo", texto: "Aplicamos a sua marca e importamos produtos, preços, cores e tamanhos." },
  { titulo: "Fotos", texto: "Sua equipe envia as fotos ou a NG3 faz a sessão na loja, conforme a opção escolhida." },
  { titulo: "Pagamento e frete", texto: "Configuramos PIX, cartão, frete e retirada na loja." },
  { titulo: "Testes e treinamento", texto: "Fazemos compras de teste e treinamos a equipe para atender os pedidos." },
  { titulo: "Lançamento", texto: "Loja no ar no seu domínio, com 30 dias de suporte prioritário." },
];

/* ---------- peças de layout ---------- */

function Navegador({ src, alt, endereco, className = "" }: { src: string; alt: string; endereco: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex h-8 items-center gap-1.5 bg-slate-100 px-3">
        <i className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <i className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-500">{endereco}</span>
      </div>
      <Image src={src} alt={alt} width={1440} height={900} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
    </div>
  );
}

function Celular({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[28px] border-[7px] border-[#06142e] bg-black shadow-2xl shadow-black/50 ${className}`}>
      <Image src={src} alt={alt} width={780} height={1688} sizes="260px" className="h-auto w-full" />
    </div>
  );
}

function Rotulo({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.22em] ${claro ? "text-[#6fc4e8]" : "text-[#0779a6]"}`}>{children}</p>
  );
}

function CardPlano({ plano }: { plano: Plano }) {
  const destaque = Boolean(plano.destaque);
  return (
    <div
      className={`relative flex flex-col rounded-3xl p-8 ${
        destaque
          ? "bg-[#0b2149] text-white shadow-[0_30px_70px_-25px_rgba(11,33,73,0.7)] ring-2 ring-[#f5b942] lg:-my-4 lg:py-12"
          : "border border-slate-200 bg-white text-slate-900"
      }`}
    >
      {plano.destaque && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-[#f5b942] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b2149]">
          {plano.destaque}
        </span>
      )}
      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${destaque ? "text-[#6fc4e8]" : "text-[#0779a6]"}`}>{plano.rotulo}</p>
      <h3 className="mt-2 text-xl font-bold">{plano.titulo}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${destaque ? "text-white/70" : "text-slate-500"}`}>{plano.descricao}</p>
      <p className="mt-6 text-5xl font-extrabold tracking-tight">
        {plano.preco}
        {plano.sufixo && <span className={`ml-1 text-base font-medium ${destaque ? "text-white/60" : "text-slate-500"}`}>{plano.sufixo}</span>}
      </p>
      {plano.nota && <p className={`mt-2 text-sm ${destaque ? "text-[#f5b942]" : "text-emerald-700"}`}>{plano.nota}</p>}
      <ul className={`mt-6 grid gap-3 border-t pt-6 text-sm ${destaque ? "border-white/15" : "border-slate-200"}`}>
        {plano.itens.map((item, i) => {
          const incluso = item.incluso !== false;
          return (
            <li key={i} className={`flex gap-3 ${incluso ? "" : destaque ? "text-white/40" : "text-slate-400"}`}>
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  incluso ? (destaque ? "bg-[#f5b942] text-[#0b2149]" : "bg-[#0894c4]/15 text-[#0779a6]") : "bg-slate-200/60 text-slate-400"
                }`}
              >
                <IconeLoja nome={incluso ? "check" : "menos"} className="h-3 w-3" />
              </span>
              <span>{item.texto}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- página ---------- */

export default function LojaVirtual() {
  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Topo */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#06142e]/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white/40 hover:text-white">
              <IconeLoja nome="voltar" className="h-3.5 w-3.5" />
              Painel
            </Link>
            <span className="text-sm font-extrabold tracking-[0.12em] text-white">
              NG3 <span className="text-[#6fc4e8]">SOFT</span>
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-white/60 md:flex">
            <a href="#portfolio" className="hover:text-white">Portfólio</a>
            <a href="#recursos" className="hover:text-white">Recursos</a>
            <a href="#implantacao" className="hover:text-white">Implantação</a>
            <a href="#mensalidade" className="hover:text-white">Mensalidade</a>
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25d366] px-4 py-2 text-xs font-bold text-[#06142e] transition hover:brightness-110">
            Pedir proposta
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#06142e] text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(8,148,196,0.35),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(245,185,66,0.12),transparent_40%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:pb-32 lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6fc4e8]/30 bg-[#6fc4e8]/10 px-4 py-1.5 text-xs font-semibold text-[#a6dcf2]">
              <IconeLoja nome="sacola" className="h-3.5 w-3.5" />
              Loja virtual para moda e calçados
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Sua loja aberta{" "}
              <span className="bg-gradient-to-r from-[#6fc4e8] via-[#2fa9d9] to-[#f5b942] bg-clip-text text-transparent">24 horas</span>, com a cara da sua marca.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Lojas virtuais completas para roupas, calçados e acessórios: catálogo com milhares de peças, PIX, parcelamento, frete por CEP e uma compra que funciona de verdade no celular.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={LOJA_NO_AR} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0b2149] shadow-lg transition hover:bg-[#f5b942]">
                Ver a loja no ar
                <IconeLoja nome="externo" className="h-4 w-4" />
              </a>
              <a href="#implantacao" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/60">
                Ver investimento
                <IconeLoja nome="seta" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative pb-10 pr-6 sm:pr-10">
            <Navegador src="/images/loja/home.jpg" alt="Página inicial da loja Autêntica" endereco="autentica · loja virtual" />
            <Celular src="/images/loja/mobile.jpg" alt="Loja Autêntica no celular" className="absolute bottom-0 right-0 w-[30%] animate-flutuar" />
            <span className="absolute -left-3 top-1/4 hidden animate-flutuar rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#0b2149] shadow-xl sm:block">
              <span className="text-emerald-600">5% off</span> no PIX
            </span>
            <span className="absolute -left-6 bottom-0 hidden animate-flutuar rounded-2xl bg-[#f5b942] px-4 py-2.5 text-sm font-bold text-[#0b2149] shadow-xl [animation-delay:1.5s] sm:block">
              3x sem juros
            </span>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-200 lg:grid-cols-4">
          {NUMEROS.map((n, i) => (
            <div key={n.valor} className={`p-6 sm:p-8 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} border-slate-200`}>
              <p className="text-4xl font-extrabold tracking-tight text-[#0b2149]">{n.valor}</p>
              <p className="mt-2 text-sm leading-snug text-slate-500">{n.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfólio */}
      <section id="portfolio" className="scroll-mt-16 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Rotulo>Portfólio · Case</Rotulo>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Autêntica: moda multimarcas no digital</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Loja multimarcas com Tommy Hilfiger, Ellus, Colcci, Reserva, Acostamento, Forum e outras. Levamos o catálogo inteiro para o online, com navegação por departamento, marca, faixa de preço e campanhas sazonais.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <figure className="rounded-3xl bg-[#0b2149] p-5 lg:col-span-2">
              <Navegador src="/images/loja/categoria.jpg" alt="Página de categoria com filtros" endereco="/masculino" />
              <figcaption className="mt-4 px-1 text-sm text-white/70">
                <b className="text-white">Categorias com filtros.</b> Tipo de peça, tamanho e ordenação, com contagem de produtos em cada filtro.
              </figcaption>
            </figure>
            <figure className="flex flex-col rounded-3xl bg-gradient-to-br from-[#0894c4] to-[#0b2149] p-5">
              <div className="flex flex-1 items-center justify-center gap-4 py-2">
                <Celular src="/images/loja/mobile.jpg" alt="Início da loja no celular" className="w-[44%] max-w-[180px]" />
                <Celular src="/images/loja/mobile-produto.jpg" alt="Produto no celular" className="mt-10 w-[44%] max-w-[180px]" />
              </div>
              <figcaption className="mt-4 px-1 text-sm text-white/80">
                <b className="text-white">Pensada para o celular.</b> Barra inferior estilo aplicativo: início, categorias, busca, favoritos e sacola.
              </figcaption>
            </figure>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <figure className="rounded-3xl border border-slate-200 bg-white p-5">
              <Navegador src="/images/loja/produto.jpg" alt="Página de produto" endereco="/produto" className="border-slate-200 shadow-lg shadow-slate-900/10" />
              <figcaption className="mt-4 px-1 text-sm text-slate-600">
                <b className="text-slate-900">Página de produto.</b> Galeria com zoom, cor e tamanho por estoque, preço no PIX e parcelado, frete por CEP.
              </figcaption>
            </figure>
            <figure className="rounded-3xl border border-slate-200 bg-white p-5">
              <Navegador src="/images/loja/presentes.jpg" alt="Vitrine de presentes" endereco="/presentes" className="border-slate-200 shadow-lg shadow-slate-900/10" />
              <figcaption className="mt-4 px-1 text-sm text-slate-600">
                <b className="text-slate-900">Vitrines de campanha.</b> Presentes por faixa de preço e ranking dos mais vendidos, prontos para Natal, Dia das Mães e Black Friday.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="scroll-mt-16 bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Rotulo>O que vem na loja</Rotulo>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Tudo o que uma loja de moda precisa para vender</h2>
            <p className="mt-4 text-lg text-slate-600">Recursos que já funcionam no case Autêntica e entram em qualquer nova implantação.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RECURSOS.map((r) => (
              <div key={r.titulo} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-[#0894c4]/40 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b2149] text-[#6fc4e8] transition group-hover:bg-[#0894c4] group-hover:text-white">
                  <IconeLoja nome={r.icone} />
                </span>
                <h3 className="mt-5 text-base font-bold">{r.titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{r.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implantação */}
      <section id="implantacao" className="scroll-mt-16 py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Rotulo>Investimento · Implantação</Rotulo>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Duas formas de colocar a loja no ar</h2>
            <p className="mt-4 text-lg text-slate-600">A diferença está em quem cuida das fotos dos produtos. A loja, os recursos e o suporte são os mesmos nas duas opções.</p>
          </div>
          <div className="mt-14 grid items-start gap-8 md:grid-cols-2">
            {IMPLANTACAO.map((p) => (
              <CardPlano key={p.rotulo} plano={p} />
            ))}
          </div>

          {/* Fotos */}
          <div className="mt-20 grid items-center gap-10 rounded-3xl bg-white p-8 ring-1 ring-slate-200 sm:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              <Rotulo>Por que as fotos importam</Rotulo>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">Foto boa vende. Desenho ilustrativo só segura o lugar.</h3>
              <p className="mt-3 text-slate-600">
                Em moda, a pessoa compra o que vê: caimento, tecido e cor. Recomendamos lançar com fotos reais dos mais vendidos e das novidades e completar o restante do catálogo aos poucos, dentro da mensalidade.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-bold">Serviço de imagem avulso</th>
                      <th className="px-4 py-3 text-right font-bold">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {IMAGEM_AVULSA.map((l) => (
                      <tr key={l.servico} className="border-t border-slate-200">
                        <td className="px-4 py-3 text-slate-700">{l.servico}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-[#0b2149]">{l.valor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <figure className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                <Image src="/images/loja/produto.jpg" alt="Produto com imagem ilustrativa" width={1440} height={900} sizes="240px" className="aspect-[3/4] w-full object-cover object-[28%_50%]" />
                <figcaption className="bg-slate-50 px-3 py-2 text-xs text-slate-500">Hoje: imagem ilustrativa</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl ring-2 ring-[#0894c4]">
                <div className="flex aspect-[3/4] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#d2eef9] to-[#a6dcf2] p-4 text-center text-sm font-semibold text-[#0b2149]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0779a6] shadow">
                    <IconeLoja nome="estrela" />
                  </span>
                  Foto real da peça: fundo neutro, frente, costas e detalhe
                </div>
                <figcaption className="bg-[#0894c4] px-3 py-2 text-xs font-semibold text-white">Depois: foto real tratada</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Mensalidade */}
      <section id="mensalidade" className="scroll-mt-16 bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Rotulo>Investimento · Mensalidade</Rotulo>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Mensalidade fixa, sem comissão sobre as vendas</h2>
            <p className="mt-4 text-lg text-slate-600">Você paga um valor fixo por mês. Vendeu mais, o lucro é todo seu.</p>
          </div>
          <div className="mt-16 grid items-start gap-8 lg:grid-cols-3">
            {MENSALIDADE.map((p) => (
              <CardPlano key={p.rotulo} plano={p} />
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Não incluso</p>
              <ul className="mt-5 grid gap-3 text-sm text-slate-600">
                {NAO_INCLUSO.map((t) => (
                  <li key={t} className="flex gap-3">
                    <IconeLoja nome="menos" className="mt-0.5 h-4 w-4 text-slate-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0779a6]">Condições</p>
              <ul className="mt-5 grid gap-3 text-sm text-slate-700">
                {CONDICOES.map((t) => (
                  <li key={t} className="flex gap-3">
                    <IconeLoja nome="check" className="mt-0.5 h-4 w-4 text-[#0894c4]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Etapas */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Rotulo>Como funciona</Rotulo>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Do briefing à primeira venda</h2>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {ETAPAS.map((e, i) => (
              <li key={e.titulo} className="relative border-t-2 border-[#0b2149] pt-6">
                <span className="absolute -top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#0894c4] text-sm font-extrabold text-white ring-4 ring-slate-50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold">{e.titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Chamada final */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0894c4] via-[#0b4f86] to-[#0b2149] px-8 py-16 text-center text-white sm:px-16">
          <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-[#6fc4e8]/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -left-10 -z-10 h-72 w-72 rounded-full bg-[#f5b942]/20 blur-3xl" />
          <Rotulo claro>Vamos conversar</Rotulo>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Sua loja pode ser a próxima do portfólio</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Veja o case no ar, navegue pelo celular e chame a gente no WhatsApp para montar a proposta da sua loja.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-4 text-sm font-bold text-[#06142e] shadow-lg transition hover:brightness-110">
              <IconeLoja nome="conversa" className="h-4 w-4" />
              Falar no WhatsApp
            </a>
            <a href={LOJA_NO_AR} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#0b2149]">
              Ver a loja no ar
              <IconeLoja nome="externo" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#06142e] py-8 text-sm text-white/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
          <span>
            NG3 Soft ·{" "}
            <a href="https://www.ng3soft.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white">ng3soft.com.br</a> ·{" "}
            <a href="https://instagram.com/ng3soft" target="_blank" rel="noopener noreferrer" className="hover:text-white">@ng3soft</a>
          </span>
          <span>Valores de dezembro de 2026</span>
        </div>
      </footer>
    </div>
  );
}
