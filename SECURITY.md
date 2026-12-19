# Security
Treat exported configuration as private. Never upload family backups, screenshots, credentials or speech content to public issues. Use private GitHub vulnerability reporting after a maintainer enables it. Until then report directly to the project owner privately. Maintain a tested backup before reproducing storage errors.

Boundaries include browser state, downloaded JSON, hosting, voice providers, dependencies and the release channel. Render user content as text. Accept only known card IDs and bundled icons. Limit imported file size and validate structure. A local user can still replace board content. Browser storage offers no authentication or encryption. Use separate browser contexts when needed.

Before public release review lockfile advisories, hosting headers, HTTPS, frame restrictions, caching, permissions, logging and content policy compatibility with Next and WebAssembly. Recheck after updates. Use [OWASP ASVS](https://asvs.owasp.org/) for applicable requirements. No penetration test or compliance claim.
