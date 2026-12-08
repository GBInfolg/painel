import { IconeMenu, MarcaNg3 } from "@/app/components/SidebarIcones";

const MODULOS: Array<{ icone: string; titulo: string; texto: string }> = [
  { icone: "Vendas", titulo: "Vendas e PDV", texto: "Venda rápida, delivery, consignação e ordem de serviço local e web." },
  { icone: "Cadastro", titulo: "Notas fiscais", texto: "NF-e, NFC-e, NFS-e Nacional, MDF-e e CT-e." },
  { icone: "Estoque", titulo: "Estoque e compras", texto: "Entrada por XML, transferências, faltas e sugestão de compra." },
  { icone: "Financeiro", titulo: "Financeiro", texto: "Contas a pagar e receber, conciliação bancária e de cartões." },
  { icone: "SNGPC", titulo: "Farmácia", texto: "SNGPC, controlados, lotes e uso contínuo." },
  { icone: "Relatórios", titulo: "Gestão", texto: "Dashboards, curva ABC, margem e relatórios fiscais." },
];

/** Painel de apresentação NG3 (igual à tela de login do gbinfoapp, sem o formulário de acesso). */
export default function Painel() {
  return (
    <main className="flex min-h-screen flex-col bg-sidebar px-8 py-10 text-sidebar-texto lg:px-14 lg:py-12">
      <MarcaNg3 />
      <div className="mt-12 max-w-2xl lg:mt-20">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white lg:text-4xl">
          Gestão completa da sua empresa, em qualquer lugar.
        </h1>
        <p className="mt-4 text-base text-sidebar-suave">
          Vendas, fiscal, estoque e financeiro integrados ao mesmo banco de dados do sistema da loja.
        </p>
      </div>
      <ul className="mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MODULOS.map((m) => (
          <li key={m.titulo} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-ativo/20 text-[#6fc4e8]">
              <IconeMenu nome={m.icone} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-white">{m.titulo}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-sidebar-suave">{m.texto}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-10 text-xs text-sidebar-suave">
        NG3 Sistemas de Gestão · Suporte: 87 9 9626-0692
      </p>
    </main>
  );
}
