"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "../../utils/client";
import { signupSchema } from "../../schemas/authSchema";

export default function SignUpPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Clear all registration fields.
  function resetForm() {
    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  }

  // Handle registration and Zod validation.
  async function handleSignUp(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const result = signupSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      setErrorMessage(result.error.issues[0].message);
      return;
    }

    setLoading(true);

    try {
      const supabase = getSupabaseClient();

      const { data, error } = await supabase.auth.signUp({
        email: result.data.email,
        password: result.data.password,
        options: {
          data: {
            full_name: result.data.fullName,
          },
        },
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      // Clear the form after successful registration.
      resetForm();

      if (data.session) {
        router.replace("/");
        router.refresh();
      } else {
        setSuccessMessage(
          "Please check your email to confirm your account."
        );
      }
    } catch {
      setErrorMessage(
        "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3 text-white outline-none transition focus:border-[#FFC107]";

  const labelStyle =
    "mb-2 block text-sm text-neutral-300";

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-black px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#111111] p-8 shadow-xl">

        {/* Logo */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            <span className="text-[#FFC107]">IMR</span> Movies
          </h1>

          <p className="mt-2 text-neutral-400">
            Create your account
          </p>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSignUp}
          autoComplete="off"
          noValidate
          className="space-y-5"
        >

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className={labelStyle}>
              Full name
            </label>

            <input
              id="fullName"
              name="signup-full-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              autoComplete="off"
              required
              className={inputStyle}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelStyle}>
              Email address
            </label>

            <input
              id="email"
              name="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="off"
              required
              className={inputStyle}
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className={labelStyle}>
              Password
            </label>

            <input
              id="password"
              name="signup-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              autoComplete="new-password"
              required
              className={inputStyle}
            />

            <p className="mt-1 text-xs text-neutral-500">
              Must contain at least 8 characters.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className={labelStyle}
            >
              Confirm password
            </label>

            <input
              id="confirmPassword"
              name="signup-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
              className={inputStyle}
            />
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {errorMessage}
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div
              role="status"
              className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400"
            >
              {successMessage}
            </div>
          )}

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#FFC107] p-3 font-semibold text-black transition hover:bg-yellow-500 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Sign In Link */}
        <p className="mt-6 text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#FFC107] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}