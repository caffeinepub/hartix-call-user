import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Check,
  CreditCard,
  MessageCircle,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: MessageCircle,
    title: "Messaging Hub",
    desc: "Send and receive messages instantly with any contact on the platform.",
  },
  {
    icon: Users,
    title: "Contacts",
    desc: "Add users by their unique ID and build your personal network.",
  },
  {
    icon: CreditCard,
    title: "Billing",
    desc: "Just $1 (≈₹80) to unlock 30 more days. Secure payments via Stripe.",
  },
  {
    icon: Shield,
    title: "Admin Dashboard",
    desc: "Host panel with full user oversight, earnings, and account management.",
  },
];

const dashboardPreviews = [
  {
    title: "Chat Interface",
    color: "from-teal-light to-teal",
    icon: MessageCircle,
  },
  { title: "Contact List", color: "from-blue-100 to-blue-200", icon: Users },
  {
    title: "Payment Portal",
    color: "from-green-100 to-green-200",
    icon: CreditCard,
  },
  {
    title: "Host Analytics",
    color: "from-purple-100 to-purple-200",
    icon: Star,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-teal flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-foreground text-lg">
                HARTIX
              </span>
              <span className="block text-[10px] text-muted-foreground tracking-widest uppercase">
                Call User
              </span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </a>
            <a
              href="#support"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Support
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" size="sm" data-ocid="nav.login.button">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                size="sm"
                className="bg-foreground text-primary-foreground hover:bg-navy-light"
                data-ocid="nav.signup.button"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Trial Banner */}
      <div className="bg-teal text-white py-2.5 px-4 text-center text-sm font-medium">
        🎉 Start Free! <strong>30-Day Free Trial</strong> — No credit card
        required.
        <Link to="/signup">
          <button
            type="button"
            className="ml-3 px-3 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold transition-colors"
            data-ocid="banner.upgrade.button"
          >
            Upgrade
          </button>
        </Link>
      </div>

      {/* Hero */}
      <section className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <Badge className="bg-teal/10 text-teal border-teal/20 hover:bg-teal/10">
            Free 30-Day Trial
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight">
            HARTIX CALL USER –{" "}
            <span className="text-teal">Stay Connected,</span> Simple. Secure.
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            The all-in-one messaging platform. Sign up free, connect with anyone
            using their User ID, and unlock unlimited messaging for just $1
            after your trial.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-foreground text-primary-foreground hover:bg-navy-light w-full sm:w-auto"
                data-ocid="hero.signup.button"
              >
                Start Free Trial
              </Button>
            </Link>
            <Link to="/login">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
                data-ocid="hero.login.button"
              >
                Sign In
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-teal" /> 30 days free
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-teal" /> Only $1 after
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-teal" /> Secure Stripe
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          <div className="absolute w-80 h-80 rounded-full bg-teal/10" />
          <div className="relative bg-card rounded-2xl shadow-float border border-border p-6 w-full max-w-sm z-10">
            <div className="flex items-center gap-3 mb-4 border-b border-border pb-4">
              <div className="w-9 h-9 rounded-full bg-teal flex items-center justify-center text-white text-sm font-bold">
                H
              </div>
              <div>
                <p className="font-semibold text-sm">HARTIX Dashboard</p>
                <p className="text-xs text-muted-foreground">Live Preview</p>
              </div>
              <Badge className="ml-auto bg-green-100 text-green-700 border-green-200">
                Active
              </Badge>
            </div>
            <div className="space-y-3">
              {[
                "Messages: 1,284",
                "Contacts: 47",
                "Trial: 28 days left",
                "Status: Active",
              ].map((item) => (
                <div
                  key={item}
                  className="flex justify-between items-center text-sm"
                >
                  <span className="text-muted-foreground">
                    {item.split(":")[0]}
                  </span>
                  <span className="font-medium text-foreground">
                    {item.split(":")[1]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="w-full bg-teal/10 rounded-full h-2">
                <div
                  className="bg-teal h-2 rounded-full"
                  style={{ width: "93%" }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Trial: 28/30 days
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Everything You Need
            </h2>
            <p className="text-muted-foreground">
              Powerful features packed into one simple platform.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-background rounded-xl border border-border p-6 shadow-xs hover:shadow-card transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-teal" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Simple Pricing
            </h2>
            <p className="text-muted-foreground">
              No hidden fees. Just one small payment after your free trial.
            </p>
          </div>
          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-2xl border-2 border-teal shadow-card p-8 text-center">
              <Badge className="bg-teal text-white border-teal mb-4">
                Most Popular
              </Badge>
              <div className="mb-2">
                <span className="text-5xl font-display font-bold text-foreground">
                  $1
                </span>
                <span className="text-muted-foreground"> / 30 days</span>
              </div>
              <p className="text-muted-foreground mb-1">
                ≈ ₹80 (Indian Rupees)
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                After your free 30-day trial expires
              </p>
              <ul className="text-sm space-y-2 text-left mb-8">
                {[
                  "Unlimited messaging",
                  "Add unlimited contacts",
                  "30 days full access",
                  "Secure Stripe payment",
                  "Instant activation",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-teal flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup">
                <Button
                  className="w-full bg-foreground text-primary-foreground hover:bg-navy-light"
                  data-ocid="pricing.signup.button"
                >
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground">
              HARTIX CALL USER
            </h2>
            <p className="text-muted-foreground mt-2">Dashboard Preview</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {dashboardPreviews.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`bg-gradient-to-br ${p.color} rounded-2xl p-8 flex flex-col items-center justify-center gap-3 min-h-40 shadow-xs`}
              >
                <p.icon className="w-8 h-8 text-teal" />
                <p className="font-semibold text-foreground">{p.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-teal" />
            <span className="font-display font-bold">HARTIX CALL USER</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <Link to="/login" className="hover:text-white transition-colors">
              Login
            </Link>
          </div>
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="underline hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
