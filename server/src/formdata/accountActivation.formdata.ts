import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const activationField: FormField = {
  id: crypto.randomUUID(),
  order: 1,
  frontendSlug: "activationCode",
  label: "Activation Code",
  placeholder: "Enter the 6-digit code...",
  name: "activationCode",
  type: "number",
  min: 6,
  max: 6,
  validator: "^\\d{6}$",
  validationMessage: "Activation code must be 6 digits.",
  requiredMessage: "Activation code is required!",
  required: true,
  inputType: "text",
};

export const accountActivationFormdata: FormConfig = {
  header: "Activate Your Account",
  description:
    "Enter the 6-digit code sent to your email to activate your account.",
  button: "Activate",
  fields: [activationField],
  links: [
    {
      id: 1,
      frontendSlug: "resend-code",
      label: "Didn't receive the code?",
      labelWithLink: "Resend it",
      route: "/auth/resend-activation",
    },
    {
      id: 2,
      frontendSlug: "login",
      label: "Already activated your account?",
      labelWithLink: "Log in",
      route: "/auth/login",
    },
  ],
};
