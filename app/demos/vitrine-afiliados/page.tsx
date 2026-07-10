import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
} from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Nexa Store — Demo de Vitrine | T-RAMOS DEV",
  description:
    "Vitrine fictícia de produtos criada pela T-RAMOS DEV para demonstrar um catálogo moderno, responsivo e sem checkout real.",
  robots: {
    index: false,
    follow: true,
  },
};

const demoDisclosure =
  "Demonstração fictícia criada pela T-RAMOS DEV para apresentar uma vitrine de produtos/afiliados.";

const commerceDisclosure =
  "Produtos, preços e links são fictícios para fins de demonstração. Esta página não possui carrinho, estoque, pagamento, login ou checkout.";

const clientFitNote =
  "Este modelo é indicado para afiliados, catálogos simples e vitrines que direcionam o cliente para links externos de compra.";

const categories = [
  { name: "Beleza", count: "06 itens", description: "Cuidados pessoais com apresentação visual limpa." },
  { name: "Casa", count: "04 itens", description: "Produtos úteis com foco em rotina e organização." },
  { name: "Tecnologia", count: "05 itens", description: "Acessórios modernos para trabalho e mobilidade." },
  { name: "Bem-estar", count: "03 itens", description: "Seleção leve para hábitos e conforto diário." },
];

const products = [
  {
    name: "Luma Skin Serum",
    category: "Beleza",
    price: "R$ 89,90",
    description: "Produto fictício para demonstrar descrição curta, benefício principal e CTA externo simulado.",
    tag: "Mais visto",
    accent: "from-fuchsia-400/30 via-rose-300/10 to-white/5",
  },
  {
    name: "Nexa Desk Lamp",
    category: "Tecnologia",
    price: "R$ 149,90",
    description: "Luminária conceitual para destacar cards com hierarquia, preço e chamada de compra.",
    tag: "Destaque",
    accent: "from-violet-400/30 via-indigo-300/10 to-white/5",
  },
  {
    name: "Calm Bottle Pro",
    category: "Bem-estar",
    price: "R$ 69,90",
    description: "Item demonstrativo para uma vitrine simples, responsiva e fácil de escanear no celular.",
    tag: "Novo",
    accent: "from-emerald-300/25 via-teal-200/10 to-white/5",
  },
  {
    name: "Aura Home Kit",
    category: "Casa",
    price: "R$ 119,90",
    description: "Kit fictício para apresentar organização por categorias e comparação rápida entre itens.",
    tag: "Combo",
    accent: "from-amber-300/25 via-orange-200/10 to-white/5",
  },
  {
    name: "Velo Urban Bag",
    category: "Tecnologia",
    price: "R$ 199,90",
    description: "Produto autoral fictício com foco em layout premium, sem marcas reais ou propriedade protegida.",
    tag: "Premium",
    accent: "from-cyan-300/20 via-sky-200/10 to-white/5",
  },
  {
    name: "Soft Routine Set",
    category: "Beleza",
    price: "R$ 99,90",
    description: "Exemplo de card para vitrine afiliada com texto direto e botão de parceiro simulado.",
    tag: "Seleção",
    accent: "from-pink-300/25 via-fuchsia-200/10 to-white/5",
  },
];

const benefits = [
  "Organização clara por categoria",
  "Cards preparados para links externos",
  "Layout responsivo e leve",
  "Sem checkout falso ou comportamento enganoso",
];

export default function AffiliateShowcaseDemoPage() {
  const featuredProduct = products[1];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080a12] text-white">
      <section className="relative isolate px-5 py-5 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_16%,rgba(168,85,247,.26),transparent_30%),radial-gradient(circle_at_84%_10%,rgba(34,211,238,.14),transparent_28%),linear-gradient(135deg,#080a12,#111827_48%,#09090b)]" />
        <div className="absolute inset-0 -z-10 opacity-[.08] [background-image:linear-gradient(rgba(255,255,255,.75)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.75)_1px,transparent_1px)] [background-size:64px_64px]" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[.045] px-4 py-3 backdrop-blur-md">
          <a href="/" className="inline-flex items-center gap-3" aria-label="Voltar para T-RAMOS DEV">
            <span className="grid size-10 place-items-center rounded-full border border-fuchsia-300/40 bg-fuchsia-300/10 text-fuchsia-100">
              <ShoppingBag size={18} aria-hidden="true" />
            </span>
            <span className="leading-none">
              <strong className="block text-sm tracking-[.18em]">NEXA</strong>
              <small className="text-[10px] uppercase tracking-[.2em] text-white/50">Store Demo</small>
            </span>
          </a>
          <a
            href="#produtos"
            className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 shadow-lg shadow-black/15 transition hover:bg-fuchsia-100 sm:inline-flex"
          >
            Ver produtos
          </a>
        </header>

        <div className="mx-auto grid min-h-[630px] w-full max-w-7xl items-center gap-10 py-14 lg:grid-cols-[1fr_.88fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-fuchsia-300/20 bg-fuchsia-300/10 px-4 py-2 text-[11px] uppercase tracking-[.22em] text-fuchsia-100">
              Vitrine fictícia de afiliados
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[.94] tracking-[-.07em] text-white sm:text-7xl lg:text-8xl">
              Produtos selecionados, compra no parceiro.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
              A Nexa Store é uma marca fictícia criada para demonstrar uma vitrine moderna de produtos, com categorias,
              cards claros e CTAs preparados para direcionar o visitante a sites parceiros.
            </p>
            <p className="mt-5 max-w-xl rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3 text-sm leading-6 text-white/62">
              {demoDisclosure}
            </p>
            <p className="mt-3 max-w-xl rounded-2xl border border-fuchsia-300/15 bg-fuchsia-300/[.06] px-4 py-3 text-sm leading-6 text-fuchsia-50/72">
              {clientFitNote}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#produtos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-fuchsia-100"
              >
                Explorar vitrine <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#aviso"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/14 px-6 text-sm text-white/82 transition hover:border-fuchsia-300/50 hover:text-white"
              >
                Ver regras da demo <ShieldCheck size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[.045] p-4 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="relative min-h-[440px] overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#0d1020] p-6">
              <div className="absolute -right-20 top-8 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
              <div className="absolute -bottom-24 left-8 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />
              <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[.2em] text-white/45">
                <span>Produto em destaque</span>
                <span>Demo</span>
              </div>
              <div className={`relative z-10 mt-10 rounded-[1.7rem] border border-white/10 bg-gradient-to-br ${featuredProduct.accent} p-5`}>
                <span className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs text-white/80">{featuredProduct.tag}</span>
                <div className="mt-16 grid size-20 place-items-center rounded-3xl bg-white text-zinc-950 shadow-xl shadow-black/20">
                  <Sparkles size={28} aria-hidden="true" />
                </div>
                <h2 className="mt-8 text-3xl font-semibold tracking-[-.05em]">{featuredProduct.name}</h2>
                <p className="mt-3 text-sm leading-6 text-white/62">{featuredProduct.description}</p>
                <div className="mt-7 flex items-center justify-between gap-4">
                  <strong className="text-2xl tracking-[-.04em]">{featuredProduct.price}</strong>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                    {featuredProduct.category}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12" id="categorias">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[.24em] text-fuchsia-200/70">Categorias</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
                Navegação simples para comparar opções.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/58">
              Esta estrutura mostra como produtos podem ser organizados sem criar uma loja completa ou prometer funcionalidades inexistentes.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {categories.map((category) => (
              <article key={category.name} className="flex h-full flex-col rounded-[1.45rem] border border-white/10 bg-white/[.04] p-5 transition hover:-translate-y-1 hover:border-fuchsia-300/35 hover:bg-white/[.055]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-[-.04em]">{category.name}</h3>
                  <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/55">{category.count}</span>
                </div>
                <p className="mt-auto pt-5 text-sm leading-6 text-white/60">{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.24em] text-fuchsia-200/70">Produtos</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
              Cards prontos para uma vitrine afiliada.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/58">{commerceDisclosure}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[.04] transition hover:-translate-y-1 hover:border-fuchsia-300/35"
              >
                <div className={`min-h-44 bg-gradient-to-br ${product.accent} p-5`}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/20 px-3 py-1 text-xs text-white/78">{product.tag}</span>
                    <Star className="text-white/60" size={18} aria-hidden="true" />
                  </div>
                  <div className="mt-16 h-px bg-white/15" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[.18em] text-white/40">{product.category}</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-.04em]">{product.name}</h3>
                    </div>
                    <span className="rounded-full bg-white/8 px-3 py-1 text-sm text-white/75">{product.price}</span>
                  </div>
                  <p className="mt-6 text-sm leading-7 text-white/62">{product.description}</p>
                  <a
                    aria-label={`Comprar ${product.name} no site parceiro — demonstração sem link externo real`}
                    href="#aviso"
                    className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-fuchsia-300/24 bg-white/[.035] px-5 text-sm font-semibold text-white/88 transition hover:border-fuchsia-300/60 hover:bg-white/[.075] hover:text-white"
                  >
                    Comprar no site parceiro <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[.045] p-7 sm:p-9">
            <p className="text-xs uppercase tracking-[.24em] text-fuchsia-200/70">Produto em destaque</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
              Destaque editorial sem checkout falso.
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/62">
              Uma vitrine afiliada pode destacar um produto, explicar benefícios e encaminhar o visitante para um parceiro externo real. Nesta demo, o encaminhamento é apenas visual e demonstrativo.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 rounded-3xl border border-white/10 bg-white/[.035] p-5">
                <BadgeCheck className="mt-0.5 shrink-0 text-fuchsia-200" size={20} aria-hidden="true" />
                <p className="text-sm leading-6 text-white/70">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="aviso" className="px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-fuchsia-200 p-8 text-zinc-950 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-zinc-950/60">Aviso da demo</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
              Compra simulada, transparência real.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-950/70">{commerceDisclosure}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-950/65">
              Ao clicar em “Comprar no site parceiro”, o visitante é levado para este aviso demonstrativo em vez de um link externo real.
            </p>
            <span
              aria-label="Compra no site parceiro simulada, sem redirecionamento real"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white sm:w-auto"
              role="note"
            >
              Comprar no site parceiro <ExternalLink size={17} aria-hidden="true" />
            </span>
          </div>
          <aside className="grid gap-4">
            <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
              <Search className="text-fuchsia-200" size={22} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-.04em]">Busca planejada</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">
                A interface demonstra como uma vitrine pode evoluir futuramente com busca ou filtros, sem implementar recursos desnecessários nesta versão.
              </p>
            </div>
            <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
              <SlidersHorizontal className="text-fuchsia-200" size={22} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-.04em]">Filtro conceitual</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">
                Categorias e destaques são estáticos nesta demo para preservar performance e evitar complexidade artificial.
              </p>
            </div>
            <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
              <PackageCheck className="text-fuchsia-200" size={22} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-.04em]">Sem estoque fictício</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">
                Não há controle de estoque, carrinho, pagamento, login ou pedido real nesta demonstração.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-sm text-white/50 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row">
          <p>Nexa Store — Demo fictícia de vitrine</p>
          <a href="/" className="text-white/70 transition hover:text-white">
            Criada pela T-RAMOS DEV <Sparkles className="ml-1 inline" size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}
