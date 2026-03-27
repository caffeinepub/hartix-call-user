import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getCurrentUser,
  getUsers,
  saveCurrentUser,
  saveUsers,
} from "@/lib/storage";
import { useNavigate } from "@tanstack/react-router";
import {
  Check,
  CreditCard,
  Loader2,
  MessageCircle,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function PaymentPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    // Simulate Stripe payment flow (mock)
    setTimeout(() => {
      const user = getCurrentUser();
      if (!user) {
        navigate({ to: "/login" });
        return;
      }
      const paidUntil = Date.now() + 30 * 24 * 60 * 60 * 1000;
      const updatedUser = { ...user, isPaid: true, paidUntil };
      saveCurrentUser(updatedUser);
      const users = getUsers();
      const updatedUsers = users.map((u) =>
        u.id === user.id ? updatedUser : u,
      );
      saveUsers(updatedUsers);
      setLoading(false);
      setPaid(true);
      toast.success("Payment successful! 30 days unlocked.");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-xl text-foreground">
              HARTIX
            </span>
            <span className="block text-[10px] text-muted-foreground tracking-widest uppercase">
              Call User
            </span>
          </div>
        </div>

        {paid ? (
          <Card
            className="shadow-card text-center"
            data-ocid="payment.success_state"
          >
            <CardContent className="pt-8 pb-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Payment Successful!
              </h2>
              <p className="text-muted-foreground">
                You now have <strong>30 days</strong> of full access to HARTIX
                messaging.
              </p>
              <Button
                className="w-full bg-teal text-white hover:bg-teal-dark"
                onClick={() => navigate({ to: "/chat" })}
                data-ocid="payment.go.chat.button"
              >
                Back to Chat
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-card" data-ocid="payment.card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-2xl">
                  Unlock Access
                </CardTitle>
                <Badge className="bg-teal/10 text-teal border-teal/20">
                  Stripe Secure
                </Badge>
              </div>
              <CardDescription>
                Your trial has expired. Continue for just $1.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-background rounded-xl border border-border p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    30 days full access
                  </span>
                  <div className="text-right">
                    <span className="font-display font-bold text-2xl text-foreground">
                      $1.00
                    </span>
                    <p className="text-xs text-muted-foreground">≈ ₹80 INR</p>
                  </div>
                </div>
                <div className="border-t border-border pt-3">
                  <ul className="space-y-1.5 text-sm">
                    {[
                      "Unlimited messaging",
                      "Add unlimited contacts",
                      "Instant activation after payment",
                    ].map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-muted-foreground"
                      >
                        <Check className="w-3.5 h-3.5 text-teal flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <CreditCard className="w-4 h-4 text-teal" />
                  <span>Secure Payment via Stripe</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-background rounded-lg p-3 border border-border">
                    <p className="text-xs text-muted-foreground">Card Number</p>
                    <p className="text-sm font-mono text-muted-foreground">
                      •••• •••• •••• ••••
                    </p>
                  </div>
                  <div className="bg-background rounded-lg p-3 border border-border">
                    <p className="text-xs text-muted-foreground">Expiry</p>
                    <p className="text-sm font-mono text-muted-foreground">
                      MM / YY
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Powered by Stripe. Key:{" "}
                  <code className="font-mono">pk_live_PASTE_YOUR_KEY</code>
                </p>
              </div>

              <Button
                className="w-full bg-foreground text-primary-foreground hover:bg-navy-light"
                onClick={handlePayment}
                disabled={loading}
                data-ocid="payment.pay.button"
              >
                {loading ? (
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                ) : (
                  <CreditCard className="mr-2 w-4 h-4" />
                )}
                {loading ? "Processing payment..." : "Pay $1.00 (≈ ₹80)"}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
