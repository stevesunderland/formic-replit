import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import FormicCore from "@/pages/formic-core";
import FormicCortex from "@/pages/formic-cortex";

function Router() {
  return (
    <Switch>
      <Route path="/" component={FormicCore} /> {/* Defaulting to Core for now as homepage, or I could make a redirect */}
      <Route path="/core" component={FormicCore} />
      <Route path="/cortex" component={FormicCortex} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
