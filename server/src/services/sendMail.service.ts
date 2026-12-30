import * as nodemailer from "nodemailer";
import { throwNewError } from "../utils/throwNewError.js";
import { env } from "../config/env.js";

type MailType = "account" | "password";

type Params = {
  email: string;
  token: string;
  type: MailType;
  activationCode?: string;
};

export const sendMail = async ({
  email,
  token,
  type,
  activationCode,
}: Params): Promise<boolean> => {
  const route = {
    account: "/auth/account-activation",
    password: "/auth/reset-password",
  } as const;

  const clientOrigin = env.clientOrigin.replace(/\/+$/, "");
  const emailUrlLink = `${clientOrigin}${route[type]}/${encodeURIComponent(token)}`;

  const isDev = !env.isProduction;

  let transporter!: nodemailer.Transporter;
  let sender!: string;
  let isTestTransport = false;
  const {
    host: smtpHost,
    user: smtpUser,
    password: smtpPassword,
    from: smtpSender,
  } = env.smtp;
  const hasSmtpSettings = Boolean(
    smtpHost || smtpUser || smtpPassword || smtpSender,
  );

  if (hasSmtpSettings) {
    if (!smtpHost || !smtpUser || !smtpPassword || !smtpSender) {
      throwNewError(
        500,
        "SMTP_HOST, SMTP_USER, SMTP_PASSWORD, and MAIL_FROM must all be configured.",
      );
    }

    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: env.smtp.port,
      secure: env.smtp.secure || env.smtp.port === 465,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });
    sender = smtpSender!;
  } else if (isDev) {
    const testAccount = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    sender = `CommerceHub <${testAccount.user}>`;
    isTestTransport = true;
  } else {
    throwNewError(
      500,
      "Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, and MAIL_FROM before sending email in production.",
    );
  }

  const subjectByType: Record<MailType, string> = {
    account: "Activate Your Account",
    password: "Reset Your Password",
  };

  const textByType: Record<MailType, string> = {
    account: `Hi ${email},

    Welcome to CommerceHub! We're thrilled to have you join our community.

    To activate your account, please click the link below:
    ${emailUrlLink}

    ${activationCode ? `Use the following activation code when prompted: ${activationCode}\n` : ""}
    If the link doesn't work, copy and paste this URL into your browser:
    ${emailUrlLink}

    Thank you for joining us!
    Best regards,
    The CommerceHub Team`,

    password: `Hi ${email},

    We received a request to reset your password. To proceed, please click the link below:
    ${emailUrlLink}

    ${activationCode ? `If you are asked, you may need to enter this activation code: ${activationCode}\n` : ""}
    If you did not request a password reset, please ignore this email. Your password will remain unchanged.

    Best regards,
    The CommerceHub Team`,
  };

  const errorByType: Record<MailType, string> = {
    account: "Unable to send account activation email",
    password: "Unable to send password reset email",
  };

  const mailOptions = {
    from: sender,
    to: email,
    subject: subjectByType[type],
    text: textByType[type],
  };

  try {
    const info = await transporter.sendMail(mailOptions);

    if (env.nodeEnv === "development" && activationCode) {
      console.log(`[DEV ${type.toUpperCase()} CODE] ${activationCode}`);
    }

    if (isTestTransport) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log(`\n==================================================`);
      console.log(`✉️  DEV EMAIL PREVIEW URL: ${previewUrl}`);
      console.log(`==================================================\n`);
    }

    if (info?.accepted?.length) {
      return true;
    }

    throwNewError(500, errorByType[type]);
    return false;
  } catch (error) {
    throwNewError(500, errorByType[type]);
    return false;
  }
};
