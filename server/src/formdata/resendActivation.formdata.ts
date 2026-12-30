import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const emailField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  frontendSlug: "email",
  placeholder: "Enter your email address...",
  name: "email",
  type: "email",
  validator:
    '^(([^<>()\\[\\]\\\\.,;:\\s@"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
  validationMessage: "Please enter a valid email address.",
  requiredMessage: "Email is required!",
  required: true,
  isPassword: false,
};

export const resendActivationFormdata: FormConfig = {
  header: "Resend Activation Code",
  description:
    "Enter your email address and we 'll send you a new 6-digit activation code.",
  button: "Resend Code",
  fields: [emailField],
  links: [
    {
      id: 1,
      frontendSlug: "login",
      label: "Already activated your account?",
      labelWithLink: "Log in",
      route: "/auth/login",
    },
    {
      id: 2,
      frontendSlug: "register",
      label: "Don't have an account?",
      labelWithLink: "Register",
      route: "/auth/registration",
    },
  ],
};
