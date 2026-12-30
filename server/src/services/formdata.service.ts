import { loginFormData } from "../formdata/login.formdata";
import { registrationFormData } from "../formdata/registration.formdata";
import { accountActivationFormdata } from "../formdata/accountActivation.formdata";
import { forgotPasswordFormdata } from "../formdata/forgotPassword.formdata";
import { resendActivationFormdata } from "../formdata/resendActivation.formdata";
import { resetPasswordFormdata } from "../formdata/resetPassword.formdata";
import { changeEmailFormData } from "../formdata/changeEmail.formdata";
import { changePasswordFormData } from "../formdata/changePassword.formdata";
import { sidebarFormData } from "../formdata/sidebar.formdata.js";

import { throwNewError } from "../utils/throwNewError";

const FORMDATA_MAP = {
  login: loginFormData,
  registration: registrationFormData,
  accountActivation: accountActivationFormdata,
  forgotPassword: forgotPasswordFormdata,
  resendActivation: resendActivationFormdata,
  resetPassword: resetPasswordFormdata,
  changeEmail: changeEmailFormData,
  changePassword: changePasswordFormData,
  sidebar: sidebarFormData,
} as const;

export const getFormdata = ({ type }: { type: string }) => {
  if (!type || !(type in FORMDATA_MAP)) {
    return throwNewError(400, "Invalid type param");
  }

  const formdata = FORMDATA_MAP[type as keyof typeof FORMDATA_MAP];

  if (!formdata) {
    return throwNewError(400, "Invalid formdata for provided type");
  }

  return {
    error: false,
    message: `You have successfully fetched ${type} formdata`,
    data: formdata,
  };
};
