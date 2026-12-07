// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

export default defineConfig({
  site: 'https://docs.baseti.me',
  integrations: [
    starlight({
      title: 'basetime',
      description:
        'Official documentation for basetime — the client-work operating system for client-based businesses: CRM pipeline, 90-day and custom-domain portals, reply-by-email, scheduling, auto-time tracking, retainers & scope-drift radar, 12 built-in contract templates + 27 categorized clauses, Sign-Pay-Book onboarding rail, Estimates → Invoices → Payments → Expenses → Contracts billing flow, 4-tab live reports, teams, 15 outbound webhooks, and 25 MCP tools + 4 playbooks.',
      favicon: '/favicon.svg',
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            href: '/fonts/themes/plus-jakarta-sans-latin.woff2',
            as: 'font',
            type: 'font/woff2',
            crossorigin: 'anonymous',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            type: 'image/png',
            sizes: '32x32',
            href: '/favicon-32.png',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            sizes: '180x180',
            href: '/apple-touch-icon.png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://docs.baseti.me/og.png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:card',
            content: 'summary_large_image',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://docs.baseti.me/og.png',
          },
        },
      ],
      social: [
        { icon: 'external', label: 'baseti.me', href: 'https://baseti.me' },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/aedeeley/docs.baseti.me',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/aedeeley/docs.baseti.me/edit/main/',
      },
      customCss: ['./src/styles/basetime.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      plugins: [
        starlightLlmsTxt({
          projectName: 'basetime',
          description:
            'All your client work, in one focused app. Complete user, team, and developer documentation for solo operators and service teams running client-based businesses on basetime (baseti.me / app.baseti.me) — covering CRM, 90-day & custom-domain portals, reply-by-email, retainers & scope-drift radar, 12 built-in contract templates + 27 categorized clauses, Sign-Pay-Book onboarding rail, time tracking, Estimates → Invoices → Payments → Expenses → Contracts billing flow, 4-tab reports, teams, 15 webhooks, and 25 MCP tools + 4 playbooks.',
          optionalLinks: [
            {
              label: 'basetime Marketing Site',
              url: 'https://baseti.me',
              description: 'Product overview, live interactive demo, and pricing.',
            },
            {
              label: 'basetime App',
              url: 'https://app.baseti.me',
              description: 'Signed-in workspace and public client portals.',
            },
            {
              label: '12 Contract Templates & 27 Clauses',
              url: 'https://baseti.me/templates',
              description:
                'Browse all 12 built-in contract templates across 5 categories and 27 categorized clauses.',
            },
            {
              label: 'Product Changelog',
              url: 'https://baseti.me/changelog',
              description: 'Recent basetime releases and Wave 3 updates.',
            },
            {
              label: 'baseti.me LLM Index',
              url: 'https://baseti.me/llms.txt',
              description:
                'Canonical product and marketing overview index for AI assistants.',
            },
          ],
        }),
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Workspace Overview', slug: 'getting-started/overview' },
            { label: '5-Minute Quickstart', slug: 'getting-started/quickstart' },
            {
              label: 'Navigation & Shortcuts',
              slug: 'getting-started/navigation-and-shortcuts',
            },
            {
              label: 'Importing & Exporting Clients',
              slug: 'getting-started/importing-clients',
            },
          ],
        },
        {
          label: 'Today & Daily Workflow',
          items: [
            {
              label: 'Today Command Center',
              slug: 'today/today-command-center',
            },
            {
              label: 'Alerts Hub & Messages Dock',
              slug: 'today/alerts-and-messages',
            },
          ],
        },
        {
          label: 'Clients, CRM & Portals',
          items: [
            {
              label: 'CRM Pipeline & Intake Forms',
              slug: 'clients-crm/crm-pipeline-and-intake',
            },
            {
              label: '360° Client Hub & Contacts',
              slug: 'clients-crm/client-hub-and-contacts',
            },
            {
              label: '90-Day Client Portals & Requests',
              slug: 'clients-crm/client-portals',
            },
            {
              label: 'Custom Domains & Reply-by-Email',
              slug: 'clients-crm/custom-domains-and-reply-by-email',
            },
            {
              label: 'Client Pulse & Wait Clock',
              slug: 'clients-crm/client-pulse-and-wait-clock',
            },
            {
              label: 'Deliverables & Approvals',
              slug: 'clients-crm/deliverables',
            },
          ],
        },
        {
          label: 'Projects, Schedule & Time',
          items: [
            {
              label: 'Projects, Tasks & Checklists',
              slug: 'work-schedule/projects-and-tasks',
            },
            {
              label: 'Retainers, Scope-Drift & Offboarding',
              slug: 'work-schedule/retainers-scope-drift-and-offboarding',
            },
            {
              label: 'Calendar, Find Time & Holidays',
              slug: 'work-schedule/schedule-and-calendar',
            },
            {
              label: 'Calendar Sync & Booking Links',
              slug: 'work-schedule/calendar-sync-and-bookings',
            },
            {
              label: 'Time Tracking & Auto-Recording',
              slug: 'work-schedule/time-tracking',
            },
          ],
        },
        {
          label: 'Billing, Contracts & Reports',
          items: [
            {
              label: 'Estimates & Verified E-Signatures',
              slug: 'billing-reports/estimates-and-esignatures',
            },
            {
              label: 'Invoicing, Retainers & Expenses',
              slug: 'billing-reports/invoicing-and-expenses',
            },
            {
              label: 'Payments, Stripe & PayPal',
              slug: 'billing-reports/payments',
            },
            {
              label: 'Contracts, Templates & Onboarding Rail',
              slug: 'billing-reports/contracts-and-onboarding-rail',
            },
            {
              label: 'Live Reports, Exports & Sharing',
              slug: 'billing-reports/reports-and-exports',
            },
          ],
        },
        {
          label: 'Teams & Customization',
          items: [
            {
              label: 'Teams, Roles & Permissions',
              slug: 'teams-customization/teams-and-permissions',
            },
            {
              label: 'Timesheets & Project Budgets',
              slug: 'teams-customization/timesheets-and-budgets',
            },
            {
              label: 'White-Label Client Branding',
              slug: 'teams-customization/white-label-branding',
            },
            {
              label: 'Themes, Sidebar & Accessibility',
              slug: 'teams-customization/themes-and-accessibility',
            },
          ],
        },
        {
          label: 'Developers & API',
          items: [
            {
              label: 'MCP OAuth 2.1 & API Tokens',
              slug: 'developers/api-tokens-and-mcp',
            },
            {
              label: 'Outbound Webhooks & HMAC',
              slug: 'developers/webhooks',
            },
          ],
        },
        {
          label: 'Account, Pricing & Security',
          items: [
            {
              label: 'Account, Sign-In & Data Export',
              slug: 'reference/account-and-settings',
            },
            {
              label: 'Pricing, Trial & Refunds',
              slug: 'reference/pricing-plans-and-refunds',
            },
            {
              label: 'Security, Privacy & Compliance',
              slug: 'reference/security-and-privacy',
            },
            {
              label: 'Troubleshooting & FAQ',
              slug: 'reference/troubleshooting-and-faq',
            },
          ],
        },
      ],
    }),
  ],
});
