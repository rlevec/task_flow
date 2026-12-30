import { Router } from "express";
import { formdataController } from "../controllers/formdata.controller.js";
import { unauthMiddleware } from "../middlewares/unauth.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get(
  "/:type",
  (req, res, next) => {
    const { type } = req.params;

    const authType = ["changeEmail", "changePassword", "sidebar"];

    if (authType.includes(type)) {
      return authMiddleware(req, res, next);
    }

    return unauthMiddleware(req, res, next);
  },
  formdataController,
);

export default router;
