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
  generateId,
  getUsers,
  saveCurrentUser,
  saveUsers,
} from "@/lib/storage";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.email.includes("@")) e.email = "Enter a valid email address.";
    if (form.username.length < 3)
      e.username = "Username must be at least 3 characters.";
    if (form.password.length < 6)
      e.password = "Password must be at least 6 characters.";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      if (users.find((u) => u.username === form.username)) {
        setErrors({ username: "Username already taken." });
        setLoading(false);
        return;
      }
      if (form.username === "alipatel") {
        setErrors({ username: "Username already taken." });
        setLoading(false);
        return;
      }
      const newUser = {
        id: generateId(),
        email: form.email,
        username: form.username,
        password: form.password,
        trialStartDate: Date.now(),
        isPaid: false,
        isHost: false,
      };
      saveUsers([...users, newUser]);
      saveCurrentUser(newUser);
      toast.success("Account created! Welcome to HARTIX.");
      navigate({ to: "/chat" });
    }, 600);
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
        <Card className="shadow-card" data-ocid="signup.card">
          <CardHeader>
            <CardTitle className="font-display text-2xl">
              Create Account
            </CardTitle>
            <CardDescription>
              Start your free 30-day trial today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  data-ocid="signup.email.input"
                />
                {errors.email && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="signup.email.error"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="e.g. john_doe"
                  value={form.username}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, username: e.target.value }))
                  }
                  data-ocid="signup.username.input"
                />
                {errors.username && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="signup.username.error"
                  >
                    {errors.username}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  data-ocid="signup.password.input"
                />
                {errors.password && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="signup.password.error"
                  >
                    {errors.password}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full bg-foreground text-primary-foreground hover:bg-navy-light"
                disabled={loading}
                data-ocid="signup.submit.button"
              >
                {loading ? (
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                ) : null}
                {loading ? "Creating account..." : "Create Account"}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-teal hover:underline"
                data-ocid="signup.login.link"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
