/* Tactical Broadcast style note: routing is a continuous broadcast surface; every route keeps the same language, navigation, and visual signal hierarchy. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Tournament from "./pages/Tournament";
import Teams from "./pages/Teams";
import Matches from "./pages/Matches";
import Standings from "./pages/Standings";
import Live from "./pages/Live";
import ApplicationStatus from "./pages/ApplicationStatus";
import Control from "./pages/Control";
import NotFound from "./pages/NotFound";
import { SiteShell } from "./components/SiteShell";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <SiteShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/tournament" component={Tournament} />
        <Route path="/teams" component={Teams} />
        <Route path="/matches" component={Matches} />
        <Route path="/live" component={Live} />
        <Route path="/application-status" component={ApplicationStatus} />
        <Route path="/control" component={Control} />
        <Route path="/standings" component={Standings} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </SiteShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster theme="dark" />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
