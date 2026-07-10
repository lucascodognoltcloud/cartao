import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/solutions/solution-page";
import { DirectoryList } from "@/components/sections/solucoes/directory/directory-list";

export const metadata: Metadata = {
  title: "Soluções",
  description:
    "Estrutura White Label, controle de acesso, gestão comercial, antecipação de recebíveis, conciliação, registradora, dashboards e monitoramento de risco: tudo em uma plataforma.",
  alternates: { canonical: "/solucoes" },
};

export default function SolucoesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          eyebrow="Soluções"
          title="Soluções completas para a sua operação de pagamentos"
          lead="Da captura ao repasse, da prevenção de fraude à estruturação de recebíveis. Escolha o que sua operação precisa e opere tudo em uma plataforma só."
          breadcrumbs={[{ label: "Início", href: "/" }, { label: "Soluções" }]}
        />

        <Section>
          <DirectoryList />
        </Section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
