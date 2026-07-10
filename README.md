# T-RAMOS DEV Portfolio

Official portfolio for **T-RAMOS DEV**, a personal brand focused on modern, responsive, and professional web interfaces.

The project presents T-RAMOS DEV as a serious web development brand in progress, with clear services, commercial demos, a client-oriented solution guide, and a polished responsive experience.

## Live links

- Live website: [https://tramosdev.codex.app.br/](https://tramosdev.codex.app.br/)
- Barbearia Aurora demo: [https://tramosdev.codex.app.br/demos/barbearia-aurora/](https://tramosdev.codex.app.br/demos/barbearia-aurora/)
- Nexa Store demo: [https://tramosdev.codex.app.br/demos/vitrine-afiliados/](https://tramosdev.codex.app.br/demos/vitrine-afiliados/)
- Repository: [https://github.com/T-RamosDev/t-ramos-dev-portfolio](https://github.com/T-RamosDev/t-ramos-dev-portfolio)

## Main features

- Responsive professional landing page.
- Commercial project demos for portfolio presentation.
- Client-focused Solution Guide to help visitors choose the right type of website.
- Custom language switcher with Portuguese, English, and Spanish.
- Accessibility and performance-focused structure.
- Reusable components and modular sections.
- Static export deployment.

## Commercial demos

### Barbearia Aurora

A fictional premium barbershop landing page demo created by T-RAMOS DEV for portfolio purposes.

It demonstrates how a local business can present services, differentiators, service area, pricing examples, and a safe simulated appointment call to action.

### Nexa Store

A fictional affiliate/product showcase demo created by T-RAMOS DEV for portfolio purposes.

It demonstrates how products, categories, highlights, and partner-purchase calls to action can be organized without creating a fake checkout, cart, stock system, payment flow, or login.

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Git/GitHub
- Static export

## Project structure

```txt
app/                  Application routes, metadata, demos, and global styles
components/           Shared UI and application components
components/sections/  Home page sections
data/                 Content, translations, and official links
public/               Public assets and brand images
scripts/              Local utility and deploy scripts
```

## Local development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Create a production build:

```bash
pnpm run build
```

## Deployment

This project is configured for static export. The production build generates static files in:

```txt
out/
```

For static hosting, publish the contents of `out/`.

### Safe deploy configuration

Real deploy credentials must stay local.

- `deploy.config.json` is ignored by Git and must not be committed.
- `deploy.config.example.json` is a placeholder file that documents the expected shape of the local config.
- Do not commit passwords, tokens, private keys, host credentials, or private deployment paths.

## Notes

The portfolio is intentionally honest about the current stage of T-RAMOS DEV. It avoids fictional clients, fake professional experience, fake certificates, and misleading results.

The goal is to show professional care, technical evolution, and a strong foundation for future web projects.
