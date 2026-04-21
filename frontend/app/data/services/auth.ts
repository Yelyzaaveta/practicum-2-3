import type { SignupFormValues, SigninFormValues } from "@/app/data/validation/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337/api";

type TAuthUser = {
  id: number;
  username: string;
  email: string;
};

type TAuthResponse = {
  jwt: string;
  user: TAuthUser;
};

type TStrapiError = {
  status: number;
  name: string;
  message: string;
  details?: Record<string, unknown>;
};

type TAuthServiceResponse = TAuthResponse | { error: TStrapiError };

export function isAuthError(response: TAuthServiceResponse): response is { error: TStrapiError } {
  return "error" in response;
}

export function isAuthSuccess(response: TAuthServiceResponse): response is TAuthResponse {
  return "jwt" in response;
}

export async function registerUserService(
  userData: SignupFormValues
): Promise<TAuthServiceResponse | undefined> {
  const url = new URL("/auth/local/register", API_URL);

  try {
    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data as TAuthServiceResponse;
  } catch (error) {
    console.error("Registration Service Error:", error);
    return undefined;
  }
}

export async function loginUserService(
  userData: SigninFormValues
): Promise<TAuthServiceResponse | undefined> {
  const url = new URL("/auth/local", API_URL);

  try {
    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data as TAuthServiceResponse;
  } catch (error) {
    console.error("Login Service Error:", error);
    return undefined;
  }
}
