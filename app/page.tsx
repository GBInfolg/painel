import Image from "next/image";
import { IconeMenu, MarcaNg3 } from "@/app/components/SidebarIcones";
import DestaqueLojaVirtual from "@/app/components/DestaqueLojaVirtual";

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
    <main className="flex min-h-screen flex-col bg-sidebar text-sidebar-texto lg:grid lg:grid-cols-[minmax(0,1fr)_auto]">
      {/* Apresentação (desktop à esquerda; no celular fica abaixo do cartão) */}
      <section className="@container order-2 flex min-w-0 flex-col px-8 py-10 lg:order-1 lg:px-14 lg:py-12">
        <MarcaNg3 />
        {/* Duas colunas só quando a área da apresentação tem largura para isso (não a tela inteira) */}
        <div className="mt-8 grid gap-10 lg:mt-12 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @5xl:items-start">
          {/* Destaque da loja virtual: primeiro quando estreito, à direita quando largo */}
          <DestaqueLojaVirtual className="@5xl:order-2" />
          <div className="min-w-0 @5xl:order-1">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white lg:text-4xl">
                Gestão completa da sua empresa, em qualquer lugar.
              </h1>
              <p className="mt-4 text-base text-sidebar-suave">
                Vendas, fiscal, estoque e financeiro integrados ao mesmo banco de dados do sistema da loja.
              </p>
            </div>
            <ul className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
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
          </div>
        </div>
        <p className="mt-auto pt-10 text-xs text-sidebar-suave">
          NG3 Sistemas de Gestão · Suporte: 87 9 9626-0692
        </p>
      </section>

      {/* Cartão de Natal: ocupa a altura inteira da tela no desktop e a largura inteira no celular */}
      <section className="order-1 flex items-center justify-center p-4 sm:p-6 lg:order-2 lg:sticky lg:top-0 lg:h-screen lg:border-l lg:border-white/10">
        <Image
          src="/images/cartao-natal.png"
          alt="Feliz Natal! Boas Festas e um Próspero Ano Novo. NG3 e GBInfo Automação Comercial."
          width={1206}
          height={1305}
          priority
          sizes="(min-width: 1024px) 92vh, 100vw"
          className="h-auto w-full max-w-[640px] rounded-2xl shadow-2xl shadow-black/50 lg:max-h-[calc(100vh-3rem)] lg:w-auto lg:max-w-[40vw]"
        />
      </section>
    </main>
  );
}
