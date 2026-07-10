import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Barbearia Aurora — Demo Comercial",
  description:
    "Landing page fictícia criada pela T-RAMOS DEV para demonstrar uma presença digital premium para negócios locais.",
  robots: {
    index: false,
    follow: true,
  },
};

const services = [
  {
    name: "Corte clássico",
    price: "R$ 45",
    description: "Acabamento limpo, alinhamento e finalização pensada para o dia a dia.",
  },
  {
    name: "Barba completa",
    price: "R$ 38",
    description: "Toalha quente, desenho, navalha e hidratação com acabamento preciso.",
  },
  {
    name: "Combo Aurora",
    price: "R$ 75",
    description: "Corte, barba e finalização premium em uma experiência completa.",
  },
];

const demoDisclosure =
  "Demonstração fictícia criada pela T-RAMOS DEV para apresentar uma landing page de negócio local.";

const priceDisclosure = "Valores fictícios para fins de demonstração.";

const clientFitNote =
  "Modelo indicado para negócios locais que precisam apresentar serviços, facilitar o contato e transmitir confiança no celular.";

const differentials = [
  "Fluxo de agendamento por WhatsApp",
  "Ambiente climatizado e reservado",
  "Atendimento com hora marcada",
  "Produtos profissionais na finalização",
];

const gallery = [
  { title: "Corte alinhado", label: "Estilo urbano" },
  { title: "Barba desenhada", label: "Navalha e hidratação" },
  { title: "Finalização premium", label: "Detalhes que valorizam" },
];

export default function BarberShopDemoPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0908] text-[#fffaf3]">
      <section className="relative isolate min-h-[700px] px-5 py-5 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,.22),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(168,85,247,.18),transparent_26%),linear-gradient(135deg,#0b0908,#17110d_55%,#09090b)]" />
        <div className="absolute inset-0 -z-10 opacity-[.08] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:72px_72px]" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[.04] px-4 py-3 backdrop-blur-md">
          <a href="/" className="inline-flex items-center gap-3" aria-label="Voltar para T-RAMOS DEV">
            <span className="grid size-10 place-items-center rounded-full border border-amber-300/40 bg-amber-300/10 text-amber-200">
              <Scissors size={18} aria-hidden="true" />
            </span>
            <span className="leading-none">
              <strong className="block text-sm tracking-[.18em]">AURORA</strong>
              <small className="text-[10px] uppercase tracking-[.2em] text-white/50">Barbearia</small>
            </span>
          </a>
          <a
            href="#contato"
            className="hidden rounded-full bg-amber-300 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-200 sm:inline-flex"
          >
            Ver simulação
          </a>
        </header>

        <div className="mx-auto grid min-h-[590px] w-full max-w-7xl items-center gap-10 py-14 lg:grid-cols-[1.02fr_.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-[11px] uppercase tracking-[.22em] text-amber-100">
              Demo fictícia para negócio local
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[.92] tracking-[-.07em] text-white sm:text-7xl lg:text-8xl">
              Corte, barba e presença marcante.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
              A Barbearia Aurora é uma marca fictícia criada para demonstrar como uma landing page pode transformar
              um serviço local em uma experiência digital clara, confiável e pronta para receber clientes.
            </p>
            <p className="mt-5 max-w-xl rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3 text-sm leading-6 text-white/62">
              {demoDisclosure}
            </p>
            <p className="mt-3 max-w-xl rounded-2xl border border-amber-300/18 bg-amber-300/[.07] px-4 py-3 text-sm leading-6 text-amber-50/72">
              {clientFitNote}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                aria-label="Ver simulação de agendamento da demo Barbearia Aurora"
                href="#contato"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-300 px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                Ver simulação de agendamento <MessageCircle size={17} aria-hidden="true" />
              </a>
              <a
                href="#servicos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/14 px-6 text-sm text-white/82 transition hover:border-amber-300/50 hover:text-white"
              >
                Ver serviços <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="relative rounded-[2rem] border border-white/10 bg-white/[.045] p-4 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="relative min-h-[400px] overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#150f0b] p-6">
              <div className="absolute inset-x-8 top-10 h-48 rounded-full bg-amber-300/20 blur-3xl" />
              <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[.2em] text-white/45">
                <span>Agenda</span>
                <span>Hoje</span>
              </div>
              <div className="relative z-10 mt-16 rounded-3xl border border-amber-200/18 bg-black/25 p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-amber-300 text-zinc-950">
                    <CalendarDays size={21} aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-emerald-300/30 px-3 py-1 text-xs text-emerald-200">
                    4 horários livres
                  </span>
                </div>
                <h2 className="mt-8 text-3xl font-semibold tracking-[-.05em]">Atendimento com hora marcada.</h2>
                <p className="mt-3 text-sm leading-6 text-white/58">
                  Um bloco de conversão claro ajuda o visitante a entender o serviço e tomar ação sem procurar informação.
                </p>
              </div>
              <div className="relative z-10 mt-5 grid grid-cols-3 gap-3">
                {["09:30", "14:00", "18:30"].map((time) => (
                  <span key={time} className="rounded-2xl border border-white/10 bg-white/[.04] px-3 py-4 text-center text-sm text-white/75">
                    {time}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="servicos" className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.24em] text-amber-200/70">Serviços</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">Planos simples, escolha rápida.</h2>
            <p className="mt-5 text-sm leading-7 text-white/58">{priceDisclosure}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.name} className="flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-white/[.04] p-6 transition hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[.055]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold tracking-[-.04em]">{service.name}</h3>
                  <span className="rounded-full bg-amber-300/12 px-3 py-1 text-sm text-amber-100">{service.price}</span>
                </div>
                <p className="mt-auto pt-8 text-sm leading-7 text-white/62">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[.24em] text-amber-200/70">Diferenciais</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">Confiança antes do primeiro corte.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {differentials.map((item) => (
              <div key={item} className="flex gap-3 rounded-3xl border border-white/10 bg-white/[.035] p-5">
                <CheckCircle2 className="mt-0.5 shrink-0 text-amber-200" size={20} aria-hidden="true" />
                <p className="text-sm leading-6 text-white/70">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[.24em] text-amber-200/70">Visual</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">Galeria sem depender de fotos.</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/60">
              Nesta demo, os cartões visuais simulam direção de arte sem usar imagens externas ou clientes reais.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {gallery.map((item, index) => (
              <article key={item.title} className="group min-h-72 overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[.04]">
                <div className="relative h-full min-h-72 p-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_24%,rgba(251,191,36,.28),transparent_28%),linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.02))]" />
                  <div className="absolute bottom-8 right-8 text-[9rem] font-semibold leading-none tracking-[-.1em] text-white/[.035]">
                    0{index + 1}
                  </div>
                  <div className="relative z-10 flex h-full min-h-60 flex-col justify-between">
                    <span className="w-fit rounded-full border border-amber-200/20 px-3 py-1 text-xs text-amber-100">{item.label}</span>
                    <h3 className="max-w-xs text-3xl font-semibold tracking-[-.05em]">{item.title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-amber-300 p-8 text-zinc-950 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-zinc-950/60">Contato</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">Pronto para reservar seu horário?</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-950/70">
              Este bloco simula um CTA de WhatsApp para mostrar como um negócio local pode receber contatos com menos atrito.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <span
                aria-label="WhatsApp simulado, sem envio de mensagem"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white sm:w-auto"
                role="note"
              >
                WhatsApp simulado <MessageCircle size={17} aria-hidden="true" />
              </span>
              <small className="max-w-sm text-xs leading-5 text-zinc-950/65">
                CTA demonstrativo: nenhum número real é usado e nenhuma mensagem será enviada.
              </small>
            </div>
          </div>
          <aside className="grid gap-4">
            <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
              <MapPin className="text-amber-200" size={22} aria-hidden="true" />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-.04em]">Área de atendimento</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">Centro fictício de São Paulo · Atendimento local por agendamento.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
                <Clock3 className="text-amber-200" size={22} aria-hidden="true" />
                <p className="mt-5 text-sm text-white/62">Terça a sábado · 09h às 19h</p>
              </div>
              <div className="rounded-[1.7rem] border border-white/10 bg-white/[.04] p-6">
                <ShieldCheck className="text-amber-200" size={22} aria-hidden="true" />
                <p className="mt-5 text-sm leading-7 text-white/62">
                  Dados, marca, horários e valores fictícios, criados apenas para demonstração.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-sm text-white/50 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row">
          <p>Barbearia Aurora — Demo fictícia</p>
          <a href="/" className="text-white/70 transition hover:text-white">
            Criada pela T-RAMOS DEV <Sparkles className="ml-1 inline" size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}
