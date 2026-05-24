/**
 * Site personalization — LOCAL OVERRIDE (gitignored).
 *
 * Edit freely; this file is excluded from source control. See
 * `src/config/site.example.ts` for the canonical placeholder version that
 * ships in the public repo.
 */
export const SITE_CONFIG = {
  brandName: "Physical Media Vault",
  logoUrl: "/site-logo.png",

  ownerName: "Thamara Kandabada",
  ownerTagline: "Generalist. Tinkerer.",
  ownerUrl: "https://thamara.co.uk",
  ownerLogoUrl: "/site-logo.png",
  ownerLogoAlt: "Thamara Kandabada Logo",

  footerLinks: [
    { label: "Digital Garden", href: "https://thamara.co.uk/garden" },
    { label: "Say Hello", href: "https://thamara.co.uk/contact/" },
  ] as { label: string; href: string }[],

  githubRepo: "https://github.com/thamarakandabada/physicalmediavault",
};
