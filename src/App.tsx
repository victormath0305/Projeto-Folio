import { useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { TemplatesSection } from './components/sections/TemplatesSection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { AboutSection } from './components/sections/AboutSection';
import { TemplateInspectorModal } from './components/modals/TemplateInspectorModal';
import { LegalModal } from './components/modals/LegalModal';
import { ResumeEditorView } from './components/editor/ResumeEditorView';
import { PublicModelsPage } from './components/pages/PublicModelsPage';
import { PublicGuidesHubPage } from './components/pages/PublicGuidesHubPage';
import { PublicGuidePage } from './components/pages/PublicGuidePage';
import { PublicLegalPage } from './components/pages/PublicLegalPage';
import { SupportPixPage } from './components/pages/SupportPixPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { EditorialAdSlot } from './components/monetization/EditorialAdSlot';
import { AdBlockRecoveryModal } from './components/monetization/AdBlockRecoveryModal';
import { storageService } from './services/storageService';
import {
  applyRouteSEOMetadata,
  AppRouteView,
  EditorialArticleSlug,
  PublicGuideSlug,
  PublicLegalSlug,
} from './services/seoService';
import { analyticsService } from './services/analyticsService';
import { adSenseService } from './services/adSenseService';
import {
  ResumeDocument,
  ResumeTemplateId,
  WorkspacePreferences,
} from './types/resume';

const EDITORIAL_ARTICLE_SLUGS: EditorialArticleSlug[] = [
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
];

const PUBLIC_GUIDE_SLUGS: PublicGuideSlug[] = [
  'guias',
  'modelos-de-curriculo',
  ...EDITORIAL_ARTICLE_SLUGS,
];

const PUBLIC_LEGAL_SLUGS: PublicLegalSlug[] = [
  'privacidade',
  'termos-de-uso',
  'contato',
  'apoie',
];

function resolveViewFromLocation(): AppRouteView {
  if (typeof window === 'undefined') return 'landing';

  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (pathname === 'editor' || window.location.hash === '#editor') {
    return 'editor';
  }

  if (PUBLIC_GUIDE_SLUGS.includes(pathname as PublicGuideSlug)) {
    return pathname as PublicGuideSlug;
  }

  if (PUBLIC_LEGAL_SLUGS.includes(pathname as PublicLegalSlug)) {
    return pathname as PublicLegalSlug;
  }

  const hashSlug = window.location.hash.replace(/^#\/?/, '');
  if (PUBLIC_GUIDE_SLUGS.includes(hashSlug as PublicGuideSlug)) {
    return hashSlug as PublicGuideSlug;
  }
  if (PUBLIC_LEGAL_SLUGS.includes(hashSlug as PublicLegalSlug)) {
    return hashSlug as PublicLegalSlug;
  }

  if (pathname && pathname !== 'index.html') {
    return 'not-found';
  }

  return 'landing';
}

export interface AppProps {
  initialView?: AppRouteView;
}

export function App({ initialView }: AppProps = {}) {
  const [preferences, setPreferences] = useState<WorkspacePreferences>(() =>
    storageService.loadPreferences()
  );

  const [activeView, setActiveView] = useState<AppRouteView>(() =>
    initialView ?? resolveViewFromLocation()
  );

  // Estado do Inspetor de Documento A4 em Escala Ampliada
  const [inspectedDoc, setInspectedDoc] = useState<ResumeDocument | null>(null);
  const [inspectedTemplate, setInspectedTemplate] =
    useState<ResumeTemplateId>('editorial');

  // Estado dos Documentos Normativos (Privacidade e Termos — Resumo Rápido em Modal)
  const [legalModalType, setLegalModalType] = useState<
    'privacidade' | 'termos' | null
  >(null);

  // Estado do Modal de Aviso de Adblock (Dispensável e Não-Bloqueante)
  const [adBlockModalOpen, setAdBlockModalOpen] = useState<boolean>(false);

  // Atualiza dinamicamente SEO (<title>, meta description, canonical, robots, OpenGraph e JSON-LD)
  useEffect(() => {
    const meta = applyRouteSEOMetadata(activeView);
    analyticsService.ensureGoogleAnalyticsLoaded();
    analyticsService.trackEvent('page_view', { route: meta.path });

    // Inicializa a tag oficial de Ad Blocking Recovery (Funding Choices) quando configurada no ambiente;
    // caso contrário, executa a detecção leve do FOLIO em páginas públicas para exibir o modal editorial dispensável.
    if (adSenseService.isRouteAllowedForAds(activeView)) {
      const officialLoaded = adSenseService.ensureOfficialAdBlockRecoveryLoaded();
      if (!officialLoaded && !adSenseService.isAdBlockNoticeDismissedInSession()) {
        let cancelled = false;
        const timerId = window.setTimeout(() => {
          void adSenseService.detectAdBlocker().then((isBlocked) => {
            if (
              !cancelled &&
              isBlocked &&
              !adSenseService.isAdBlockNoticeDismissedInSession()
            ) {
              setAdBlockModalOpen(true);
            }
          });
        }, 1800);

        return () => {
          cancelled = true;
          window.clearTimeout(timerId);
        };
      }
    }
  }, [activeView]);

  useEffect(() => {
    const handleLocationChange = () => {
      if (
        window.location.hash === '#topo' ||
        window.location.hash === '#modelos' ||
        window.location.hash === '#beneficios' ||
        window.location.hash === '#como-funciona' ||
        window.location.hash === '#sobre'
      ) {
        setActiveView('landing');
        return;
      }
      setActiveView(resolveViewFromLocation());
    };

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const handleSelectTemplate = (templateId: ResumeTemplateId) => {
    const updated = storageService.savePreferences({ selectedTemplateId: templateId });
    setPreferences(updated);
    analyticsService.trackEvent('select_template', { templateId });
  };

  const handleOpenEditor = (
    templateId?: ResumeTemplateId,
    firstJobMode?: boolean
  ) => {
    const targetTemplate = templateId ?? preferences.selectedTemplateId;
    const updated = storageService.savePreferences({
      selectedTemplateId: targetTemplate,
      lastView: 'editor',
    });
    setPreferences(updated);

    if (firstJobMode) {
      const currentDoc = storageService.loadResumeDocument(targetTemplate);
      storageService.saveResumeDocument({
        ...currentDoc,
        metadata: {
          ...currentDoc.metadata,
          templateId: targetTemplate,
          isFirstJobMode: true,
        },
      });
    }

    analyticsService.trackEvent('start_resume', {
      templateId: targetTemplate,
      isFirstJobMode: Boolean(firstJobMode),
    });

    setActiveView('editor');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/editor');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToLanding = () => {
    const updated = storageService.savePreferences({ lastView: 'landing' });
    setPreferences(updated);
    setActiveView('landing');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToRoute = (route: AppRouteView) => {
    if (route === 'editor') {
      handleOpenEditor();
      return;
    }
    if (route === 'landing') {
      handleBackToLanding();
      return;
    }

    const updated = storageService.savePreferences({ lastView: 'landing' });
    setPreferences(updated);
    setActiveView(route);
    if (typeof window !== 'undefined') {
      const targetUrl = route === 'not-found' ? '/404' : `/${route}`;
      window.history.pushState(null, '', targetUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInspectDocument = (
    document: ResumeDocument,
    templateId: ResumeTemplateId
  ) => {
    setInspectedDoc(document);
    setInspectedTemplate(templateId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink selection:bg-vermilion selection:text-sheet overflow-x-hidden">
      {/* Link de salto para acessibilidade por teclado (WCAG 2.2 AA) */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-vermilion focus:text-sheet focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase"
      >
        Pular para o conteúdo principal
      </a>

      {activeView === 'editor' ? (
        /* Editor de Currículos: 100% livre de anúncios para não interferir no preenchimento nem na prévia A4 */
        <ResumeEditorView
          initialTemplateId={preferences.selectedTemplateId}
          onBackToLanding={handleBackToLanding}
          onInspectDocument={handleInspectDocument}
        />
      ) : (
        <>
          {/* Cabeçalho Editorial */}
          <Header
            selectedTemplateId={preferences.selectedTemplateId}
            onOpenStartModal={handleOpenEditor}
            onNavigateToRoute={handleNavigateToRoute}
          />

          {/* Conteúdo Principal */}
          <main id="conteudo-principal" className="flex-1">
            {activeView === 'landing' && (
              <>
                <HeroSection
                  hasSavedResume={storageService.hasSavedResumeDraft()}
                  onOpenStartModal={handleOpenEditor}
                  onContinueSavedResume={() => handleOpenEditor(preferences.selectedTemplateId)}
                  onInspectDocument={handleInspectDocument}
                />

                <TemplatesSection
                  selectedTemplateId={preferences.selectedTemplateId}
                  onSelectTemplate={handleSelectTemplate}
                  onOpenStartModal={handleOpenEditor}
                  onInspectDocument={handleInspectDocument}
                />

                {/* Espaço Publicitário Modular (Apenas quando AdSense real estiver configurado e consentido) */}
                <EditorialAdSlot placement="landing" activeView={activeView} />

                <BenefitsSection />

                <HowItWorksSection
                  selectedTemplateId={preferences.selectedTemplateId}
                  onOpenStartModal={handleOpenEditor}
                />

                <AboutSection onNavigateToRoute={handleNavigateToRoute} />
              </>
            )}

            {activeView === 'modelos-de-curriculo' && (
              <>
                <PublicModelsPage
                  selectedTemplateId={preferences.selectedTemplateId}
                  onSelectAndStartEditor={(tpl) => {
                    handleSelectTemplate(tpl);
                    handleOpenEditor(tpl);
                  }}
                  onInspectDocument={handleInspectDocument}
                  onNavigateToRoute={handleNavigateToRoute}
                />
                <EditorialAdSlot placement="content" activeView={activeView} />
              </>
            )}

            {activeView === 'guias' && (
              <>
                <PublicGuidesHubPage
                  onNavigateToRoute={handleNavigateToRoute}
                  onStartEditor={() => handleOpenEditor()}
                />
                <EditorialAdSlot placement="content" activeView={activeView} />
              </>
            )}

            {EDITORIAL_ARTICLE_SLUGS.includes(activeView as EditorialArticleSlug) && (
              <>
                <PublicGuidePage
                  slug={activeView as EditorialArticleSlug}
                  onStartEditorWithConfig={(tpl, firstJob) => {
                    handleSelectTemplate(tpl);
                    handleOpenEditor(tpl, firstJob);
                  }}
                  onInspectDocument={handleInspectDocument}
                  onNavigateToRoute={handleNavigateToRoute}
                />
                <EditorialAdSlot placement="content" activeView={activeView} />
              </>
            )}

            {(activeView === 'privacidade' ||
              activeView === 'termos-de-uso' ||
              activeView === 'contato') && (
              <PublicLegalPage
                slug={activeView}
                onNavigateToRoute={handleNavigateToRoute}
                onStartEditor={() => handleOpenEditor()}
              />
            )}

            {activeView === 'apoie' && (
              <SupportPixPage
                onNavigateToRoute={handleNavigateToRoute}
                onStartEditor={() => handleOpenEditor()}
              />
            )}

            {activeView === 'not-found' && (
              <NotFoundPage
                onNavigateToRoute={handleNavigateToRoute}
                onStartEditor={() => handleOpenEditor()}
              />
            )}

            <EditorialAdSlot placement="footer" activeView={activeView} />
          </main>

          {/* Rodapé Editorial */}
          <Footer
            onOpenLegalModal={(type) => setLegalModalType(type)}
            onOpenStartModal={handleOpenEditor}
            onNavigateToRoute={handleNavigateToRoute}
          />
        </>
      )}

      {/* Modal: Inspetor de Documento A4 */}
      <TemplateInspectorModal
        isOpen={Boolean(inspectedDoc)}
        document={inspectedDoc}
        initialTemplateId={inspectedTemplate}
        onClose={() => setInspectedDoc(null)}
        onSelectAndStart={(chosenTemplate) => {
          setInspectedDoc(null);
          handleOpenEditor(chosenTemplate);
        }}
      />

      {/* Modal: Política de Privacidade e Termos de Uso (Resumo Rápido) */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Modal: Comunicado de Sustentabilidade / Adblock Recovery (Dispensável) */}
      <AdBlockRecoveryModal
        isOpen={adBlockModalOpen}
        onAllowAds={() => {
          setAdBlockModalOpen(false);
          if (typeof window !== 'undefined') {
            window.location.reload();
          }
        }}
        onDismiss={() => setAdBlockModalOpen(false)}
      />
    </div>
  );
}

export default App;
