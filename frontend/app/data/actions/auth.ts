"use server";

import { z } from "zod";
import { services } from "@/app/data/services";
import { isAuthError } from "@/app/data/services/auth";
import { SignupFormSchema, SigninFormSchema, type FormState } from "@/app/data/validation/auth";

export async function registerUserAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const fields = {
    username: formData.get("username") as string,
    password: formData.get("password") as string,
    email: formData.get("email") as string,
  };

  const validatedFields = SignupFormSchema.safeParse(fields);

  if (!validatedFields.success) {
    const flattenedErrors = z.flattenErrors(validatedFields.error);
    return {
      success: false,
      message: "Validation failed",
      strapiErrors: null,
      zodErrors: flattenedErrors.fieldErrors as any,
      data: { ...prevState.data, ...fields },
    };
  }

  const responseData = await services.auth.registerUserService(validatedFields.data);

  if (!responseData) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      strapiErrors: null,
      zodErrors: null,
      data: { ...prevState.data, ...fields },
    };
  }

  if (isAuthError(responseData)) {
    return {
      success: false,
      message: "Failed to register.",
      strapiErrors: responseData.error,
      zodErrors: null,
      data: { ...prevState.data, ...fields },
    };
  }

  return {
    success: true,
    message: "User registered successfully",
    strapiErrors: null,
    zodErrors: null,
    data: { ...prevState.data, ...fields },
  };
}

export async function loginUserAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const fields = {
    identifier: formData.get("identifier") as string,
    password: formData.get("password") as string,
  };

  const validatedFields = SigninFormSchema.safeParse(fields);

  if (!validatedFields.success) {
    const flattenedErrors = z.flattenErrors(validatedFields.error);
    return {
      success: false,
      message: "Validation failed",
      strapiErrors: null,
      zodErrors: flattenedErrors.fieldErrors as any,
      data: { ...prevState.data, ...fields },
    };
  }

  const responseData = await services.auth.loginUserService(validatedFields.data);

  if (!responseData) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      strapiErrors: null,
      zodErrors: null,
      data: { ...prevState.data, ...fields },
    };
  }

  if (isAuthError(responseData)) {
    return {
      success: false,
      message: "Failed to login.",
      strapiErrors: responseData.error,
      zodErrors: null,
      data: { ...prevState.data, ...fields },
    };
  }

  return {
    success: true,
    message: "Login successful",
    strapiErrors: null,
    zodErrors: null,
    data: { ...prevState.data, ...fields },
  };
}
