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
import { getUsers, saveCurrentUser } from "@/lib/storage";
import type { HartixUser } from "@/lib/storage";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      // Host login
      if (form.username === "alipatel" && form.password === "alipatel,98201") {
        const hostUser: HartixUser = {
          id: "HOST_001",
          email: "host@hartix.com",
          username: "alipatel",
          password: "alipatel,98201",
          trialStartDate: 0,
          isPaid: true,
          isHost: true,
        };
        saveCurrentUser(hostUser);
        toast.success("Welcome back, Host!");
        navigate({ to: "/host" });
        return;
      }

      // Regular user
      const users = getUsers();
      const user = users.find(
        (u) => u.username === form.username && u.password === form.password,
      );
      if (!user) {
        setError("Invalid username or password.");
        setLoading(false);
        return;
      }
      saveCurrentUser(user);
      toast.success(`Welcome back, ${user.username}!`);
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
        <Card className="shadow-card" data-ocid="login.card">
          <CardHeader>
            <CardTitle className="font-display text-2xl">
              Welcome Back
            </CardTitle>
            <CardDescription>Sign in to your HARTIX account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, username: e.target.value }))
                  }
                  data-ocid="login.username.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  data-ocid="login.password.input"
                />
              </div>
              {error && (
                <p
                  className="text-destructive text-sm"
                  data-ocid="login.error_state"
                >
                  {error}
                </p>
              )}
              <Button
                type="submit"
                className="w-full bg-foreground text-primary-foreground hover:bg-navy-light"
                disabled={loading}
                data-ocid="login.submit.button"
              >
                {loading ? (
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                ) : null}
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-teal hover:underline"
                data-ocid="login.signup.link"
              >
                Sign up free
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
