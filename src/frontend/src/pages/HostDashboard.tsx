import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getMockPayments,
  getStripeAccount,
  getUsers,
  saveCurrentUser,
  saveStripeAccount,
} from "@/lib/storage";
import { useNavigate } from "@tanstack/react-router";
import {
  CreditCard,
  DollarSign,
  LogOut,
  MessageCircle,
  Save,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function HostDashboard() {
  const navigate = useNavigate();
  const [stripeAccount, setStripeAccount] = useState(getStripeAccount);
  const [stripeInput, setStripeInput] = useState(getStripeAccount);
  const [saved, setSaved] = useState(false);

  const allUsers = getUsers();
  const payments = getMockPayments();
  const paidUsers = allUsers.filter((u) => u.isPaid && !u.isHost).length;
  const totalEarningsUSD = payments.length;
  const totalEarningsINR = totalEarningsUSD * 80;

  const handleSaveStripe = () => {
    saveStripeAccount(stripeInput);
    setStripeAccount(stripeInput);
    setSaved(true);
    toast.success("Stripe account saved!");
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    saveCurrentUser(null);
    navigate({ to: "/" });
  };

  const statsCards = [
    {
      title: "Total Earnings",
      value: `$${totalEarningsUSD}.00`,
      sub: `₹${totalEarningsINR}`,
      icon: DollarSign,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Users",
      value: allUsers.length.toString(),
      sub: "Registered accounts",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Paid Users",
      value: paidUsers.toString(),
      sub: "Active subscribers",
      icon: TrendingUp,
      color: "bg-teal/20 text-teal",
    },
    {
      title: "Revenue (INR)",
      value: `₹${totalEarningsINR}`,
      sub: `= $${totalEarningsUSD} USD`,
      icon: CreditCard,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-foreground">
                HARTIX CALL USER
              </span>
              <span className="ml-2">
                <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[11px]">
                  Host Dashboard
                </Badge>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:block">
              @alipatel
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              data-ocid="host.logout.button"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Host Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Overview of your HARTIX platform earnings and users.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((s, i) => (
            <Card
              key={s.title}
              className="shadow-xs"
              data-ocid={`host.stats.card.${i + 1}`}
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-muted-foreground">{s.title}</p>
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.color}`}
                  >
                    <s.icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="shadow-xs">
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Payment History
            </CardTitle>
            <CardDescription>
              All received payments (1 USD = 80 INR)
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table data-ocid="host.payments.table">
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Amount (USD)</TableHead>
                  <TableHead>Amount (INR)</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p, idx) => (
                  <TableRow
                    key={p.username}
                    data-ocid={`host.payment.row.${idx + 1}`}
                  >
                    <TableCell className="font-medium">{p.username}</TableCell>
                    <TableCell>${p.amount}.00</TableCell>
                    <TableCell>₹{p.amount * 80}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(p.timestamp).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        {p.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-teal/30">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-teal" />
              </div>
              <div>
                <CardTitle className="font-display text-lg">
                  Stripe Account
                </CardTitle>
                <CardDescription>
                  Payments will be routed to this account
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="stripe-id">Stripe Account ID</Label>
              <div className="flex gap-2">
                <Input
                  id="stripe-id"
                  placeholder="acct_1ABCDEfGhIjKlMnO"
                  value={stripeInput}
                  onChange={(e) => setStripeInput(e.target.value)}
                  className="font-mono"
                  data-ocid="host.stripe.input"
                />
                <Button
                  onClick={handleSaveStripe}
                  className={
                    saved
                      ? "bg-green-600 text-white"
                      : "bg-teal text-white hover:bg-teal-dark"
                  }
                  data-ocid="host.stripe.save.button"
                >
                  <Save className="w-4 h-4 mr-1" />
                  {saved ? "Saved!" : "Save"}
                </Button>
              </div>
            </div>
            {stripeAccount && (
              <div
                className="bg-teal/5 border border-teal/20 rounded-lg p-3 text-sm"
                data-ocid="host.stripe.success_state"
              >
                <p className="text-teal font-medium">
                  ✓ Payments will be routed to:{" "}
                  <code className="font-mono">{stripeAccount}</code>
                </p>
              </div>
            )}
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">
                💡 Paste your Stripe Account ID (starts with{" "}
                <code className="font-mono">acct_</code>) to receive payments.
                Find it in your Stripe Dashboard under Settings → Account
                details.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="bg-navy text-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-teal" />
            <span className="font-display font-bold text-sm">
              HARTIX CALL USER
            </span>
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
