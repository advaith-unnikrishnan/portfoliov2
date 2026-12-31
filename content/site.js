// Public content only. Never put credentials here.
export const siteConfig = {
  site: {
    name: "Advaith U",
    url: "https://advaith.co",
    title: "Advaith U | Early-stage investments at Y0",
    description:
      "Advaith U works on the early-stage investments team at Y0, meeting pre-seed founders and working with the partners on which companies Y0 backs.",
  },
  profile: {
    name: "Advaith U",
    headline: "Early-stage investments at Y0",
    portrait: "/portrait-pencil.webp",
    portraitAlt:
      "Pencil drawing of Advaith U, smiling with his hands together",
    location: "Trivandrum, Kerala",
  },
  investing: {
    organization: "Y0",
    organizationUrl: "https://y0.co",
    applicationUrl:
      "https://airtable.com/app6RARyh2NJmZoZO/pag2A1OLkKy46INHl/form",
  },
  // Only the personal address is public; the Y0 work address stays off the site.
  contact: { email: "mail@advaith.co" },
  socials: {
    linkedin: "https://www.linkedin.com/in/advaithu/",
    twitter: "https://twitter.com/advaith_u",
    instagram: "https://instagram.com/advaith.co",
    github: "https://github.com/advaith-unnikrishnan",
    substack: "https://advaithu.substack.com/",
  },
  analytics: { measurementId: "G-R4ZN2K1PJX" },
};
export function validLink(value) {
  if (!value) return null;
  try {
    return ["https:", "mailto:"].includes(new URL(value).protocol)
      ? value
      : null;
  } catch {
    return null;
  }
}
export function emailLink(email, subject, body) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "")) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  // mailto uses URI query encoding, not HTML form encoding for spaces.
  return `mailto:${email}${params.size ? `?${params.toString().replace(/\+/g, "%20")}` : ""}`;
}
export const socialLinks = [
  ["linkedin", "LinkedIn"],
  ["twitter", "X"],
  ["instagram", "Instagram"],
  ["github", "GitHub"],
  ["substack", "Newsletter on Substack"],
]
  .filter(([id]) => validLink(siteConfig.socials[id]))
  .map(([id, label]) => ({ id, label, href: siteConfig.socials[id] }));
