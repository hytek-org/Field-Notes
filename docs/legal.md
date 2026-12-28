# Legal page

The localized `/en/legal` and `/hi/legal` routes share one Privacy & Terms page with keyboard-accessible tabs. The copy is maintained in `src/lib/legal-content.ts`; the page layout and tab behavior are in `src/components/legal-page-tabs.tsx`.

The starter describes the default application behavior rather than making promises for every deployment:

- The theme preference is stored in browser `localStorage`.
- The footer-to-signup email handoff uses `sessionStorage` briefly, then an in-memory form store. The page removes the session entry after reading it; the in-memory value is cleared when edited or when a valid, consented submission begins. A newsletter email and consent timestamp are sent to the configured `NEWSLETTER_API_URL` only when a provider is enabled and a valid, consented signup is submitted. The app does not keep a subscriber database.
- The default application has no analytics, advertising pixels, visitor accounts, or contact-form backend.
- Hosting providers may process connection and security logs. Sample article imagery can be hosted on Unsplash, and external services have their own policies.

Before production, the site operator must review and update both language versions for the actual operator, contact address, hosting/CDN, newsletter provider, data retention and transfers, audience, jurisdiction, and applicable legal obligations. `siteConfig.contactEmail` in `src/config/site.ts` controls the email link on the page. The default contact and policy text are repository defaults, not legal advice or a guarantee of compliance.

The repository's MIT License applies to the software; it does not automatically grant rights to published articles, photographs, trademarks, or third-party assets. Operators should ensure the site's published content has the appropriate rights and notices.
