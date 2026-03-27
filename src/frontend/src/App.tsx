import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { getCurrentUser } from "./lib/storage";
import ChatPage from "./pages/ChatPage";
import HostDashboard from "./pages/HostDashboard";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import PaymentPage from "./pages/PaymentPage";
import SignupPage from "./pages/SignupPage";

const rootRoute = createRootRoute();

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: SignupPage,
});

const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat",
  beforeLoad: () => {
    const user = getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    if (user.isHost) throw redirect({ to: "/host" });
  },
  component: ChatPage,
});

const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment",
  beforeLoad: () => {
    const user = getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
  },
  component: PaymentPage,
});

const hostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/host",
  beforeLoad: () => {
    const user = getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    if (!user.isHost) throw redirect({ to: "/chat" });
  },
  component: HostDashboard,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  signupRoute,
  chatRoute,
  paymentRoute,
  hostRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
