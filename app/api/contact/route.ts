import { NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { isRateLimited, clientIp } from "@/lib/rate-limit";
import { verifyRecaptcha } from "@/lib/recaptcha";

// Every page that embeds the WPForms widget (content/contact,
// content/__home__, etc.) posts its plain HTML <form> here directly - see
// scripts/_tmp-wire-contact-form.mjs history / the form's `action`
// attribute. No client JS is involved; this must work with JS disabled.
const NOTIFY_TO = ["maintenance.landeco@gmail.com", "gauthier.gfexpertise@gmail.com"];

function str(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  // 5 submissions per IP per 10 minutes - a real visitor never needs more
  // than that; blocks naive scripted spam without needing a CAPTCHA.
  if (await isRateLimited("contact", { max: 5, windowMs: 10 * 60 * 1000 })) {
    return redirectTo(request, "/contact/?form-error=1");
  }

  const formData = await request.formData();

  // Honeypot: a hidden field named "website" that real visitors never see
  // or fill in, but naive bots that auto-fill every input do. Pretend
  // success without saving or emailing anything.
  if (str(formData, "website")) {
    return redirectTo(request, "/merci-pour-votre-demande/");
  }

  const recaptchaToken = str(formData, "wpforms[recaptcha]");
  if (!(await verifyRecaptcha(recaptchaToken, await clientIp()))) {
    return redirectTo(request, "/contact/?form-error=1");
  }

  const firstName = str(formData, "wpforms[fields][3][first]");
  const lastName = str(formData, "wpforms[fields][3][last]");
  const phone = str(formData, "wpforms[fields][6]");
  const email = str(formData, "wpforms[fields][5]");
  const postalCode = str(formData, "wpforms[fields][8]");
  const message = str(formData, "wpforms[fields][7]") || null;
  const topics = formData.getAll("wpforms[fields][9][]").filter((v): v is string => typeof v === "string");
  const pageUrl = str(formData, "page_url") || null;

  if (!firstName || !lastName || !phone || !email || !postalCode || topics.length === 0) {
    return redirectTo(request, "/contact/?form-error=1");
  }

  await prisma.contactSubmission.create({
    data: { firstName, lastName, phone, email, postalCode, message, topics, pageUrl },
  });

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "GF Expertise <contact@gf-expertise.fr>",
        to: NOTIFY_TO,
        replyTo: email,
        subject: `Nouvelle demande de contact - ${firstName} ${lastName}`,
        text: [
          `Nom : ${firstName} ${lastName}`,
          `Téléphone : ${phone}`,
          `E-mail : ${email}`,
          `Code postal : ${postalCode}`,
          `Concerne : ${topics.join(", ")}`,
          message ? `Message : ${message}` : null,
          pageUrl ? `Envoyé depuis : ${pageUrl}` : null,
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } catch (err) {
      // The submission is already saved in the database - a failed
      // notification email shouldn't block the visitor's confirmation.
      // Logged (not swallowed silently) so a misconfigured sender/domain
      // shows up in Vercel's function logs instead of just going unnoticed.
      console.error("Failed to send contact notification email:", err);
    }
  }

  return redirectTo(request, "/merci-pour-votre-demande/");
}

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(new URL(path, request.url), { status: 303 });
}
