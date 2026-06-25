import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const validSubjects = ["particulier", "collectif", "entreprise", "cadeau", "autre"];

const subjectLabels: Record<string, string> = {
  particulier: "Atelier individuel",
  collectif: "Atelier collectif",
  entreprise: "Atelier entreprise",
  cadeau: "Carte cadeau",
  autre: "Autre question",
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function stripNewlines(str: string): string {
  return str.replace(/[\r\n]/g, " ");
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 255;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const body = await req.json();

    // Extract and coerce to strings
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const dietary = typeof body.dietary === "string" ? body.dietary.trim() : "";

    // Required fields
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Nom, email et message sont requis" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Length limits
    if (name.length > 100) {
      return new Response(
        JSON.stringify({ error: "Le nom ne doit pas dépasser 100 caractères" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (!validateEmail(email)) {
      return new Response(
        JSON.stringify({ error: "Adresse email invalide" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (phone.length > 20) {
      return new Response(
        JSON.stringify({ error: "Le téléphone ne doit pas dépasser 20 caractères" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (subject && !validSubjects.includes(subject)) {
      return new Response(
        JSON.stringify({ error: "Sujet invalide" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (message.length > 2000) {
      return new Response(
        JSON.stringify({ error: "Le message ne doit pas dépasser 2000 caractères" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    if (dietary.length > 500) {
      return new Response(
        JSON.stringify({ error: "Les restrictions alimentaires ne doivent pas dépasser 500 caractères" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Sanitize for HTML embedding
    const safeName = escapeHtml(stripNewlines(name));
    const safeEmail = escapeHtml(stripNewlines(email));
    const safePhone = escapeHtml(stripNewlines(phone));
    const safeMessage = escapeHtml(message);
    const safeDietary = escapeHtml(dietary);

    const subjectLabel = subjectLabels[subject] || "Autre question";

    const htmlBody = `
      <h2>Nouveau message depuis le site Cerise Thérapie</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;">
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Nom</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeName}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeEmail}</td></tr>
        ${safePhone ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Téléphone</td><td style="padding:8px;border-bottom:1px solid #eee;">${safePhone}</td></tr>` : ""}
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Intéressé·e par</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(subjectLabel)}</td></tr>
        ${safeDietary ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Restrictions alimentaires</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeDietary}</td></tr>` : ""}
      </table>
      <h3 style="margin-top:24px;">Message</h3>
      <p style="white-space:pre-wrap;background:#f9f9f9;padding:16px;border-radius:8px;">${safeMessage}</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Cerise Thérapie <contact@cerisetherapie.fr>",
        to: ["alice@cerisetherapie.fr"],
        reply_to: safeEmail,
        subject: `Nouveau message de ${safeName} - ${escapeHtml(subjectLabel)}`,
        html: htmlBody,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Resend API error:", data);
      throw new Error(`Resend API error [${res.status}]`);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    return new Response(JSON.stringify({ error: "Une erreur est survenue lors de l'envoi" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});