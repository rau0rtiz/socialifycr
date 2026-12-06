import { AriVoiceAssistant } from '@/components/ari/AriVoiceAssistant';
import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getHostMode } from "@/lib/host-mode";
import ScrollToTop from "@/components/ScrollToTop";
import { ThemeProvider } from "next-themes";
import { BrandProvider } from "@/contexts/BrandContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { RoleProtectedRoute } from "@/components/RoleProtectedRoute";
import { Loader2 } from 'lucide-react';

// Lazy-loaded pages
const BrandSettings = lazy(() => import("./pages/BrandSettings"));
const Clientes = lazy(() => import("./pages/Clientes"));
const Auth = lazy(() => import("./pages/Auth"));
const AcceptInvite = lazy(() => import("./pages/AcceptInvite"));
const Invitacion = lazy(() => import("./pages/Invitacion"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const DataDeletion = lazy(() => import("./pages/DataDeletion"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const ImageDB = lazy(() => import("./pages/ImageDB"));

const Accesos = lazy(() => import("./pages/Accesos"));
const ActualizarFoto = lazy(() => import("./pages/ActualizarFoto"));
const Funnel = lazy(() => import("./pages/Funnel"));
const Comunicaciones = lazy(() => import("./pages/Comunicaciones"));
const AgencyFunnels = lazy(() => import("./pages/agencia/Funnels"));
const AgencyChats = lazy(() => import("./pages/agencia/Chats"));
const AgencyCalendario = lazy(() => import("./pages/agencia/Calendario"));
const AgencyDashboardsClientes = lazy(() => import("./pages/agencia/DashboardsClientes"));
const AgencyConversiones = lazy(() => import("./pages/agencia/Conversiones"));
const CalendarioPublico = lazy(() => import("./pages/CalendarioPublico"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));
const AdFrameworks = lazy(() => import("./pages/AdFrameworks"));
const AdFrameworkDetail = lazy(() => import("./pages/AdFrameworkDetail"));
const AdCampaignCanvas = lazy(() => import("./pages/AdCampaignCanvas"));
const AgencyCRM = lazy(() => import("./pages/AgencyCRM"));
const Producciones = lazy(() => import("./pages/Producciones"));
const ProduccionSheet = lazy(() => import("./pages/ProduccionSheet"));
const PrompterRemoto = lazy(() => import("./pages/PrompterRemoto"));
const ProduccionPublica = lazy(() => import("./pages/ProduccionPublica"));
const ReciboPublico = lazy(() => import("./pages/ReciboPublico"));
const Propuestas = lazy(() => import("./pages/Propuestas"));
const PropuestaPublica = lazy(() => import("./pages/PropuestaPublica"));
const FormularioPublico = lazy(() => import("./pages/FormularioPublico"));
const AgencyResumen = lazy(() => import("./pages/agencia/Resumen"));
const AgencyPagos = lazy(() => import("./pages/agencia/Pagos"));
const AgencyBaseDeDatos = lazy(() => import("./pages/agencia/BaseDeDatos"));
const AgencyClientDatabases = lazy(() => import("./pages/agencia/BasesDeDatosClientes"));
const PortalSelect = lazy(() => import("./pages/PortalSelect"));

const ImageDBPinGate = lazy(() => import("./pages/ImageDB").then(m => ({ default: m.ImageDBPinGate })));
const MetaOAuthCallback = lazy(() => import("./pages/MetaOAuthCallback").then(m => ({ default: m.MetaOAuthCallback })));
const CalendlyReturn = lazy(() => import("./pages/oauth/CalendlyReturn"));
const InstagramOAuthCallback = lazy(() => import("./pages/InstagramOAuthCallback").then(m => ({ default: m.InstagramOAuthCallback })));
const YouTubeOAuthCallback = lazy(() => import("./pages/YouTubeOAuthCallback").then(m => ({ default: m.YouTubeOAuthCallback })));
const TikTokOAuthCallback = lazy(() => import("./pages/TikTokOAuthCallback").then(m => ({ default: m.TikTokOAuthCallback })));
const LinkedInOAuthCallback = lazy(() => import("./pages/LinkedInOAuthCallback").then(m => ({ default: m.LinkedInOAuthCallback })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes — reduce refetches on navigation
      gcTime: 15 * 60 * 1000,   // 15 minutes — keep cache longer across page switches
      refetchOnWindowFocus: false,
      refetchOnMount: false,     // Don't refetch if data is still fresh
      retry: 1,
    },
  },
});

// Empty fallback — keeps the previous page visible while the next route's chunk loads.
// Page-level skeletons handle their own loading states.
const PageLoader = () => null;

const MODULE_LOAD_RETRY_KEY = "__lovable_module_retry_count__";
const MAX_MODULE_RETRIES = 4;

const isModuleLoadError = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return /Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module|module script|Load failed/i.test(message);
};

const settleTasks = (tasks: Array<Promise<unknown>>) =>
  Promise.all(tasks.map((task) => Promise.resolve(task).catch(() => undefined)));

const clearRuntimeCaches = async () => {
  const tasks: Promise<unknown>[] = [];

  if ("serviceWorker" in navigator && navigator.serviceWorker.getRegistrations) {
    tasks.push(
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) =>
          settleTasks(registrations.map((registration) => registration.unregister())),
        ),
    );
  }

  if ("caches" in window && window.caches.keys) {
    tasks.push(
      window.caches
        .keys()
        .then((keys) => settleTasks(keys.map((key) => window.caches.delete(key)))),
    );
  }

  await settleTasks(tasks);
};

const reloadWithCacheBust = () => {
  const url = new URL(window.location.href);
  url.searchParams.set("__reload", String(Date.now()));
  window.location.replace(url.toString());
};

class ChunkLoadErrorBoundary extends Component<{ children: ReactNode }, { recovering: boolean; failed: boolean }> {
  state = { recovering: false, failed: false };

  static getDerivedStateFromError(error: unknown) {
    return isModuleLoadError(error) ? { recovering: true, failed: false } : { recovering: false, failed: true };
  }

  componentDidCatch(error: unknown, _errorInfo: ErrorInfo) {
    if (!isModuleLoadError(error)) return;

    const retryCount = Number(sessionStorage.getItem(MODULE_LOAD_RETRY_KEY) || "0");
    sessionStorage.setItem(MODULE_LOAD_RETRY_KEY, String(retryCount + 1));

    if (retryCount >= MAX_MODULE_RETRIES) {
      reloadWithCacheBust();
      return;
    }

    void clearRuntimeCaches().finally(reloadWithCacheBust);
  }

  render() {
    if (this.state.recovering) return <PageLoader />;
    if (this.state.failed) return <NotFound />;
    return this.props.children;
  }
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light">
      <TooltipProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AuthProvider>
            <BrandProvider>
              <Toaster />
              <Sonner />
              <AriVoiceAssistant />
              <ChunkLoadErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  {getHostMode() === 'producciones' ? (
                  <Routes>
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/accept-invite" element={<AcceptInvite />} />
                    <Route path="/invitacion/:token" element={<Invitacion />} />
                    <Route path="/oauth/meta/callback" element={<MetaOAuthCallback />} />
                    <Route path="/oauth/youtube/callback" element={<YouTubeOAuthCallback />} />
                    <Route path="/oauth/tiktok/callback" element={<TikTokOAuthCallback />} />
                    <Route path="/oauth/linkedin/callback" element={<LinkedInOAuthCallback />} />
                    <Route path="/oauth/instagram/callback" element={<InstagramOAuthCallback />} />
<Route path="/oauth/calendly/return" element={<CalendlyReturn />} />
                    <Route path="/produccion-publica/:token" element={<ProduccionPublica />} />
                  <Route path="/prompter-remoto/:room" element={<PrompterRemoto />} />
                    <Route path="/recibo/:token" element={<ReciboPublico />} />
                    <Route path="/privacidad" element={<Privacy />} />
                    <Route path="/terminos" element={<Terms />} />
                    <Route path="/eliminar-datos" element={<DataDeletion />} />
                    <Route path="/" element={<Navigate to="/producciones" replace />} />
                    <Route path="/producciones" element={
                      <ProtectedRoute>
                        <RoleProtectedRoute requireAgency>
                          <Producciones />
                        </RoleProtectedRoute>
                      </ProtectedRoute>
                    } />
                    <Route path="/producciones/:sheetId" element={
                      <ProtectedRoute>
                        <RoleProtectedRoute requireAgency>
                          <ProduccionSheet />
                        </RoleProtectedRoute>
                      </ProtectedRoute>
                    } />
                    {/* Legacy paths from main host also work here */}
                    <Route path="/agencia/producciones" element={<Navigate to="/producciones" replace />} />
                    <Route path="/agencia/producciones/:sheetId" element={<Navigate to="/producciones" replace />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  ) : (
                  <Routes>
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/accept-invite" element={<AcceptInvite />} />
                  <Route path="/invitacion/:token" element={<Invitacion />} />
                  <Route path="/produccion-publica/:token" element={<ProduccionPublica />} />
                  <Route path="/prompter-remoto/:room" element={<PrompterRemoto />} />
                    <Route path="/recibo/:token" element={<ReciboPublico />} />
                  <Route path="/propuesta/:slug" element={<PropuestaPublica />} />
                  <Route path="/calendario/:token" element={<CalendarioPublico />} />
                  <Route path="/reporte/:slug" element={<PropuestaPublica />} />
                  <Route path="/plan/:slug" element={<PropuestaPublica />} />
                  <Route path="/correo/:slug" element={<PropuestaPublica />} />
                  <Route path="/formulario/:slug" element={<FormularioPublico />} />
                  <Route path="/privacidad" element={<Privacy />} />
                  <Route path="/terminos" element={<Terms />} />
                  <Route path="/eliminar-datos" element={<DataDeletion />} />
                  <Route path="/" element={<PortalSelect />} />
                  {/* Portal cliente descontinuado — ver docs/PORTAL-CLIENTE-ARCHIVADO.md */}
                  <Route path="/dashboard" element={<Navigate to="/agencia" replace />} />
                  <Route path="/mis-leads" element={<Navigate to="/agencia" replace />} />
                  <Route path="/ventas" element={<Navigate to="/agencia" replace />} />
                  <Route path="/ordenes" element={<Navigate to="/agencia" replace />} />
                  <Route path="/reportes" element={<Navigate to="/agencia" replace />} />
                  <Route path="/asistencia" element={<Navigate to="/agencia" replace />} />
                  <Route path="/comisiones" element={<Navigate to="/agencia" replace />} />
                  <Route path="/business-setup" element={<Navigate to="/agencia" replace />} />
                  <Route path="/masterclass" element={<Navigate to="/agencia" replace />} />
                  <Route path="/historial" element={<Navigate to="/agencia" replace />} />
                  <Route path="/brand-settings" element={<Navigate to="/agencia/ajustes" replace />} />
                  <Route path="/clientes" element={<Navigate to="/agencia/clientes" replace />} />
                  <Route path="/client-database" element={<Navigate to="/agencia/bases-de-datos-clientes" replace />} />
                  {/* Agency-only routes */}
                  <Route path="/accesos" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireManage>
                        <Accesos />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/bases-de-datos-clientes" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyClientDatabases />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />

                  <Route path="/agencia/crm" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyCRM />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/producciones" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Producciones />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/producciones/:sheetId" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <ProduccionSheet />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/documentacion" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Propuestas />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/propuestas" element={<Navigate to="/agencia/documentacion" replace />} />

                  <Route path="/agencia/pagos" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyPagos />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />

                  {/* Agency hub — internal CRM Agencia */}
                  <Route path="/agencia" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyResumen />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/clientes" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Clientes />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/comunicaciones" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Comunicaciones />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/base-de-datos" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyBaseDeDatos />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/funnels" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyFunnels />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/dashboards-clientes" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyDashboardsClientes />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/conversiones" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyConversiones />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/calendario" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyCalendario />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/chats" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyChats />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/funnels" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AgencyFunnels />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agencia/accesos" element={<Navigate to="/agencia/ajustes?tab=accesos" replace />} />
                  <Route path="/agencia/archivos" element={<Navigate to="/agencia/ajustes?tab=archivos" replace />} />
                  <Route path="/agencia/ajustes" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <BrandSettings />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />

                  <Route path="/ad-frameworks" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AdFrameworks />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/ad-frameworks/:id" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <AdFrameworkDetail />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/ad-frameworks/:id/campaigns/:campaignId" element={
                    <ProtectedRoute>
                      <AdCampaignCanvas />
                    </ProtectedRoute>
                  } />
                  <Route path="/image-db" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <ImageDB />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/archivos" element={<Navigate to="/agencia/ajustes?tab=archivos" replace />} />
                  {/* External PIN-protected image DB */}
                  <Route path="/imgdb" element={<ImageDBPinGate />} />
                  <Route path="/actualizar-foto" element={<ProtectedRoute><ActualizarFoto /></ProtectedRoute>} />
                  <Route path="/roadmap" element={<Funnel />} />
                  <Route path="/comunicaciones" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Comunicaciones />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/agency-leads" element={
                    <ProtectedRoute>
                      <RoleProtectedRoute requireAgency>
                        <Comunicaciones />
                      </RoleProtectedRoute>
                    </ProtectedRoute>
                  } />
                  <Route path="/desuscribirse" element={<Unsubscribe />} />
                  <Route path="/oauth/meta/callback" element={<MetaOAuthCallback />} />
                  <Route path="/oauth/youtube/callback" element={<YouTubeOAuthCallback />} />
                  <Route path="/oauth/tiktok/callback" element={<TikTokOAuthCallback />} />
                  <Route path="/oauth/linkedin/callback" element={<LinkedInOAuthCallback />} />
                  <Route path="/oauth/instagram/callback" element={<InstagramOAuthCallback />} />
<Route path="/oauth/calendly/return" element={<CalendlyReturn />} />
                  <Route path="*" element={<NotFound />} />
                  </Routes>
                  )}
                </Suspense>
              </ChunkLoadErrorBoundary>
            </BrandProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
