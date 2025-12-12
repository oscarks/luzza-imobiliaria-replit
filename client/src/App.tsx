import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Signup from "@/pages/signup";
import CheckoutSuccess from "@/pages/checkout-success";
import DashboardOverview from "@/pages/dashboard/overview";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/signup" component={Signup} />
      <Route path="/checkout/success" component={CheckoutSuccess} />
      <Route path="/app" component={DashboardOverview} />
      <Route path="/app/crm" component={DashboardOverview} />
      <Route path="/app/calendar" component={DashboardOverview} />
      <Route path="/app/sdr" component={DashboardOverview} />
      <Route path="/app/settings" component={DashboardOverview} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="luzza-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
