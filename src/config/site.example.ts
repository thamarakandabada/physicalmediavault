/**
 * Site personalization config — PLACEHOLDER VERSION.
 *
 * This is the template that ships in the public GitHub repo. To customize the
 * app for your own deployment, copy this file to `src/config/site.ts` and
 * edit the values below. `site.ts` is gitignored, so your personal links,
 * branding, and copy stay out of source control.
 *
 *   cp src/config/site.example.ts src/config/site.ts
 *
 * You can also drop your own `public/site-logo.png` and `public/favicon.png`
 * to replace the bundled placeholders.
 */
export const SITE_CONFIG = {
  /** Brand name shown in the header next to the logo. */
  brandName: "Physical Media Vault",

  /** Logo image path (served from /public). */
  logoUrl: "/site-logo.example.svg",

  /** Footer "owner" block. */
  ownerName: "Your Name",
  ownerTagline: "Your one-line bio.",
  ownerUrl: "https://example.com",
  ownerLogoUrl: "/site-logo.example.svg",
  ownerLogoAlt: "Owner logo",

  /** Footer link list — add/remove freely. */
  footerLinks: [
    { label: "Say Hello", href: "https://example.com/contact" },
  ] as { label: string; href: string }[],

  /** GitHub repository link used in the footer. */
  githubRepo: "https://github.com/YOUR_USERNAME/physical-media-vault",
};
