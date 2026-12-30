import { Router } from "express";

import { authController } from "../controllers/auth.controller";

import { unauthMiddleware } from "../middlewares/unauth.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validateBody } from "../middlewares/validate.middleware";

import {
  changeEmailSchema,
  loginSchema,
  registrationSchema,
  accountActivationSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resendActivationSchema,
  resetPasswordSchema,
} from "../schemas/auth.schema";

const router = Router();

router.get("/session", (req, res) => {
  if (!req.session?.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return res.json({ user: req.session.user });
});

router.post(
  "/register",
  unauthMiddleware,
  validateBody(registrationSchema),
  (req, res, next) => authController(req, res, next, "register"),
);
router.post(
  "/login",
  unauthMiddleware,
  validateBody(loginSchema),
  (req, res, next) => authController(req, res, next, "login"),
);
router.post(
  "/reset-password",
  unauthMiddleware,
  validateBody(resetPasswordSchema),
  (req, res, next) => authController(req, res, next, "resetPassword"),
);
router.post(
  "/forgot-password",
  unauthMiddleware,
  validateBody(forgotPasswordSchema),
  (req, res, next) => authController(req, res, next, "forgotPassword"),
);
router.post(
  "/resend-activation",
  unauthMiddleware,
  validateBody(resendActivationSchema),
  (req, res, next) => authController(req, res, next, "resendActivation"),
);
router.post(
  "/account-activation",
  unauthMiddleware,
  validateBody(accountActivationSchema),
  (req, res, next) => authController(req, res, next, "accountActivation"),
);
router.post(
  "/change-email",
  authMiddleware,
  validateBody(changeEmailSchema),
  (req, res, next) => authController(req, res, next, "changeEmail"),
);
router.post(
  "/change-password",
  authMiddleware,
  validateBody(changePasswordSchema),
  (req, res, next) => authController(req, res, next, "changePassword"),
);
router.post("/logout", authMiddleware, (req, res, next) =>
  authController(req, res, next, "logout"),
);

export default router;
