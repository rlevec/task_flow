import crypto from "crypto";

import type { FormConfig, FormField } from "../types";

const passwordField = ({
  name,
  placeholder,
}: {
  name: string;
  placeholder: string;
}): FormField => {
  return {
    id: crypto.randomUUID(),
    order: 2,
    isPassword: true,
    frontendSlug: name,
    placeholder: placeholder,
    name: name,
    type: "password",
    validator: "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d@$!%*#?&]{8,}$",
    validationMessage:
      "Password must be at least 8 characters long and contain at least one letter and one number.",
    requiredMessage: "Password is required!",
    required: true,
    inputType: "text",
    separateValidators: [
      {
        regex: "^.{8,100}$",
        message: "8 to 100 chars",
      },
      {
        regex: "[A-Z]",
        message: "Uppercase letter",
      },
      {
        regex: "[a-z]",
        message: "Lowercase letter",
      },
      {
        regex: "\\d",
        message: "Number",
      },
      {
        regex: "[@$!%*#?&]",
        message: "Special char",
      },
      {
        regex: "^[A-Za-z\\d@$!%*#?&]+$",
        message: "Valid characters only",
      },
    ],
    validationPills: true,
  };
};

export const changePasswordFormData: FormConfig = {
  header: "Change Your Password",
  description:
    "Enter your current password and choose a new one that meets the security requirements listed below.",
  button: "Update Password",
  fields: [
    passwordField({ name: "password", placeholder: "Enter your password..." }),
    passwordField({
      name: "newPassword",
      placeholder: "Enter your new password...",
    }),
  ],
  links: [
    {
      id: 1,
      frontendSlug: "platform",
      label: "Want to do this later?",
      labelWithLink: "Back to platform",
      route: "/",
    },
  ],
};
