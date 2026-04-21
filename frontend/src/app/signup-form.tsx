"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerUserAction, type FormState } from "@/data/actions/auth-actions";
import { ZodErrors } from "@/components/custom/zod-errors";

const INITIAL_STATE: FormState = {
  strapiErrors: null,
  zodErrors: null,
  message: undefined,
};

export function SignupForm() {
  const [formState, formAction] = useActionState(
    registerUserAction,
    INITIAL_STATE
  );

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Sign Up</h1>
        <p className="text-gray-600 mt-2">Create a new account</p>
      </div>

      {formState?.message && (
        <div className={`p-4 rounded-lg ${
          formState.strapiErrors
            ? "bg-red-50 text-red-700 border border-red-200"
            : "bg-blue-50 text-blue-700 border border-blue-200"
        }`}>
          {formState.message}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="username"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <ZodErrors error={formState?.zodErrors?.username} />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <ZodErrors error={formState?.zodErrors?.email} />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <ZodErrors error={formState?.zodErrors?.password} />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium transition"
      >
        Sign Up
      </button>

      <p className="text-center text-sm text-gray-600">
        Have an account?{" "}
        <Link href="/signin" className="text-blue-600 hover:underline">
          Sign In
        </Link>
      </p>
    </form>
  );
}
