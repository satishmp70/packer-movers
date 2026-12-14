/**
 * POST /api/quote: receives the quote form and emails every lead to the head
 * office inbox, whichever branch the customer picked (the branch is shown in
 * the email). Gmail credentials live ONLY in Vercel environment variables.
 *
 * Vercel → Project → Settings → Environment Variables:
 *   GMAIL_USER          Gmail account that sends the leads
 *   GMAIL_APP_PASSWORD  16-character App Password of that account
 *   LEAD_TO             (optional) overrides the head office inbox below
 */
const nodemailer = require("nodemailer");

const HEAD_OFFICE_EMAIL = "konnectpackersheadoffice@gmail.com";
const BRANCH_NAMES = { "mira-road": "Mira Bhayandar (Head Office)", virar: "Virar", nalasopara: "Nalasopara", dahisar: "Dahisar", malad: "Malad",
  goregaon: "Goregaon", andheri: "Andheri", santacruz: "Santacruz", dadar: "Dadar" };
const FIELDS = { name: "Name", phone: "Phone", email: "Email", type: "Move type", from: "Moving from", to: "Moving to",
  date: "Moving date", size: "Property size", distance: "Distance (km)", estimate: "Estimated budget", branch: "Branch", services: "Services", message: "Message", page: "Page" };

const clean = v => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, 1000);
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false }); }
  let body = req.body || {};
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }

  if (body._honey) return res.status(200).json({ ok: true });          // spam bot: pretend success

  const d = {};
  for (const k of Object.keys(FIELDS)) d[k] = k === "message" ? String(body[k] ?? "").trim().slice(0, 3000) : clean(body[k]);
  const mobile = d.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const bad = msg => res.status(400).json({ ok: false, error: msg });
  if (!/^[A-Za-z\u0900-\u097F .'-]{2,60}$/.test(d.name)) return bad("Enter a valid name.");
  if (!/^[6-9]\d{9}$/.test(mobile)) return bad("Enter a valid 10-digit mobile number.");
  if (/^(\d)\1{9}$/.test(mobile) || "01234567890123456789".includes(mobile) || "98765432109876543210".includes(mobile))
    return bad("Please enter a real mobile number.");
  if (d.from.length < 3 || d.to.length < 3) return bad("Enter moving from and to.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) return bad("Enter a valid moving date.");
  if (d.distance && !(/^\d+$/.test(d.distance) && +d.distance >= 1 && +d.distance <= 3000)) d.distance = "";
  d.phone = "+91 " + mobile;
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) d.email = "";

  const branchId = BRANCH_NAMES[body.branch] ? body.branch : "mira-road";
  const to = process.env.LEAD_TO || HEAD_OFFICE_EMAIL;
  d.branch = BRANCH_NAMES[branchId];

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("quote: missing GMAIL_USER / GMAIL_APP_PASSWORD");
    return res.status(500).json({ ok: false, error: "Form is not configured." });
  }

  const rows = Object.entries(FIELDS).filter(([k]) => d[k])
    .map(([k, label]) => `<tr><th align="left" style="padding:6px 12px;background:#f3f4f6">${label}</th><td style="padding:6px 12px">${esc(d[k]).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const text = Object.entries(FIELDS).filter(([k]) => d[k]).map(([k, label]) => `${label}: ${d[k]}`).join("\n");

  try {
    const mail = nodemailer.createTransport({ service: "gmail", auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } });
    await mail.sendMail({
      from: { name: "Konnect Website", address: process.env.GMAIL_USER },
      to,
      replyTo: d.email || undefined,
      subject: `New ${d.type || ""} shifting enquiry – ${d.branch} – ${d.name}`.replace(/\s+/g, " "),
      text,
      html: `<h2 style="font-family:sans-serif">New enquiry from the website</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows}</table>`
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("quote: send failed", err.message);
    return res.status(502).json({ ok: false, error: "Could not send. Please call us." });
  }
};
