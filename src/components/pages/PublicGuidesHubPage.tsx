import React from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { EDITORIAL_GUIDE_LIST } from '../../data/editorialGuides';
import { AppRouteView } from '../../services/seoService';

interface PublicGuidesHubPageProps {
  onNavigateToRoute: (route: AppRouteView) => void;
  onStartEditor: () => void;
}

/**
 * Central de Guias Editoriais de Currículo (/guias)
 * Reúne todos os 10 manuais práticos gratuitos do FOLIO preservando integralmente
 * a identidade editorial suíça (marfim, grafite, vermelho editorial e grade limpa).
 */
export const PublicGuidesHubPage: React.FC<PublicGuidesHubPageProps> = ({
  onNavigateToRoute,
  onStartEditor,
}) => {
  return (
    <article className="bg-ivory text-ink border-b border-ink">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb Semântico */}
        <nav
          aria-label="Localização na central de guias"
          className="border-b border-paper bg-ivory-warm/60 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateToRoute('landing')}
              className="inline-flex items-center gap-1.5 text-ink hover:text-vermilion font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Início FOLIO</span>
            </button>
            <span className="text-paper-dark">/</span>
            <span className="text-vermilion font-semibold uppercase">
              CENTRAL DE GUIAS DE CURRÍCULO
            </span>
          </div>
          <span>10 MANUAIS PRÁTICOS · ACESSO GRATUITO</span>
        </nav>

        {/* Cabeçalho Principal */}
        <header className="grid grid-cols-1 lg:grid-cols-12 border-b border-ink px-4 sm:px-8 py-12 sm:py-16 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-ink bg-ivory-warm px-3 py-1 mb-5">
              <BookOpen className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink font-medium">
                BIBLIOTECA EDITORIAL FOLIO · CARREIRA &amp; CURRÍCULO
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl text-ink tracking-tight leading-[1.02]">
              Guias práticos para escrever um currículo{' '}
              <span className="italic text-vermilion">claro e convincente.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-paper lg:pl-8 space-y-4">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Reunimos dez manuais objetivos com exemplos reais para cada momento da sua trajetória — do Jovem Aprendiz e estágio até sistemas ATS, revisão de erros e envio por e-mail ou WhatsApp.
            </p>
            <button
              type="button"
              onClick={onStartEditor}
              className="btn-editorial-primary py-3 px-6 text-xs sm:text-sm"
            >
              <span>Abrir editor de currículos grátis</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Grade Editorial dos 10 Guias */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-ink">
          {EDITORIAL_GUIDE_LIST.map((guide, index) => (
            <section
              key={guide.slug}
              className="p-6 sm:p-8 border-b md:odd:border-r border-ink/80 flex flex-col justify-between bg-ivory hover:bg-ivory-warm/45 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-vermilion font-semibold">
                    GUIA {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-ink-subtle truncate">
                    {guide.kicker}
                  </span>
                </div>

                <h2 className="font-serif text-3xl text-ink tracking-tight leading-tight">
                  {guide.h1Title}{' '}
                  <span className="italic text-vermilion">{guide.h1Highlight}</span>
                </h2>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {guide.lead}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-paper flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {guide.sections.length} SEÇÕES + EXEMPLOS + FAQ
                </span>
                <a
                  href={`/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToRoute(guide.slug);
                  }}
                  className="inline-flex items-center gap-1.5 border border-ink bg-ivory px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink hover:bg-ink hover:text-ivory transition-colors"
                >
                  <span>Ler guia completo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
};
