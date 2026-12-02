import { renderToString } from 'react-dom/server';
import { App } from './App';
import { EDITORIAL_GUIDES } from './data/editorialGuides';
import {
  AppRouteView,
  EditorialArticleSlug,
  ROUTE_SEO_CONFIG,
} from './services/seoService';
import { SITE_CONFIG } from './config/siteConfig';

export const PRERENDER_ROUTES: AppRouteView[] = [
  'landing',
  'guias',
  'modelos-de-curriculo',
  'curriculo-primeiro-emprego',
  'curriculo-sem-experiencia',
  'como-fazer-um-curriculo',
  'curriculo-profissional',
  'objetivo-profissional-curriculo',
  'curriculo-jovem-aprendiz',
  'curriculo-para-estagio',
  'curriculo-ats',
  'erros-no-curriculo',
  'como-enviar-curriculo-email-whatsapp',
  'privacidade',
  'termos-de-uso',
  'contato',
  'apoie',
];

export function renderRoute(view: AppRouteView) {
  const html = renderToString(<App initialView={view} />);
  const baseMeta = ROUTE_SEO_CONFIG[view];

  // Enriquece artigos com BreadcrumbList + FAQPage real (espelhando as FAQs visíveis da página)
  const guide = EDITORIAL_GUIDES[view as EditorialArticleSlug];
  if (guide) {
    const baseOrigin = SITE_CONFIG.siteUrl;
    const enrichedJsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...baseMeta.jsonLd,
          '@context': undefined,
          datePublished: '2026-11-19',
          dateModified: '2026-12-02',
          publisher: {
            '@type': 'Organization',
            name: 'FOLIO — Gerador de Currículos Gratuito',
            url: `${baseOrigin}/`,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${baseOrigin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Guias de Currículo',
              item: `${baseOrigin}/guias`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: `${guide.h1Title} ${guide.h1Highlight}`,
              item: baseMeta.canonicalUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: guide.faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };

    return {
      html,
      meta: {
        ...baseMeta,
        jsonLd: enrichedJsonLd,
      },
    };
  }

  return { html, meta: baseMeta };
}
