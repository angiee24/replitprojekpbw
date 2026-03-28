import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-context";

// Public Pages
import Home from "@/pages/public/Home";
import Profile from "@/pages/public/Profile";
import Gallery from "@/pages/public/Gallery";
import Kiosks from "@/pages/public/Kiosks";
import Reviews from "@/pages/public/Reviews";
import Events from "@/pages/public/Events";
import Detail from "@/pages/public/Detail";
import Login from "@/pages/auth/Login";

// Admin Pages
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminHistory from "@/pages/admin/History";
import AdminGallery from "@/pages/admin/Gallery";
import AdminKiosks from "@/pages/admin/Kiosks";
import AdminReviews from "@/pages/admin/Reviews";

import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    }
  }
});

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/profile" component={Profile} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/kiosks" component={Kiosks} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/events" component={Events} />
      <Route path="/detail" component={Detail} />
      <Route path="/login" component={Login} />

      {/* Admin Routes (Protected by AdminLayout inside components) */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/history" component={AdminHistory} />
      <Route path="/admin/gallery" component={AdminGallery} />
      <Route path="/admin/kiosks" component={AdminKiosks} />
      <Route path="/admin/reviews" component={AdminReviews} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
