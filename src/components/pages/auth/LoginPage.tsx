import { useState } from "react";
import { authApi } from "@/api/auth.api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Loader2 } from "lucide-react";
import bgImage from "@/components/img/image.png";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      toast.success("Login successful");
      nav("/tasks");
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT – BRAND */}
      <div
        className="relative hidden lg:flex items-center justify-center text-white"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 max-w-md px-10 space-y-6 text-center">
          <h1 className="text-4xl font-bold leading-tight">
            Task Management System
          </h1>
          <p className="text-lg opacity-90">
            Organize your work, manage tasks, and collaborate with your team
            efficiently.
          </p>
        </div>
      </div>

{/* RIGHT – LOGIN */}
<div className="relative flex items-center justify-center bg-linear-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 overflow-hidden">
  {/* Decorative blurred shapes */}
  <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />
  <div className="absolute bottom-0 -left-32 w-96 h-96 bg-indigo-400/30 rounded-full blur-3xl" />

  {/* Login Card */}
  <form
    onSubmit={submit}
    className="relative z-10 w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-xl shadow-2xl p-8 space-y-6 border border-white/40"
  >
    {/* Header */}
    <div className="text-center space-y-1">
      <h2 className="text-2xl font-semibold text-gray-800">
        Welcome 
      </h2>
      <p className="text-sm text-gray-500">
        Login to continue to your workspace
      </p>
    </div>

    {/* Email */}
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Email address
      </label>
      <div className="relative">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="email"
          className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
    </div>

    {/* Password */}
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-600">
        Password
      </label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="password"
          className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
    </div>

    {/* Button */}
    <button
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2.5 font-medium transition"
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      Sign In
    </button>

    {/* Footer */}
    <p className="text-center text-sm text-gray-500">
      Don’t have an account?{" "}
      <span
        onClick={() => nav("/register")}
        className="text-blue-600 cursor-pointer font-medium hover:underline"
      >
        Register
      </span>
    </p>
  </form>
</div>

    </div>
  );
}
