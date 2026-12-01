import 'dotenv/config'
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type { ThemeConfig } from '@docusaurus/preset-classic';

const config: Config = {
  url: 'https://eslint-config.nishkohli.in/',
  baseUrl: '/',
  projectName: 'eslint-config',
  organizationName: 'nish1896',
  title: '@nish1896/eslint-config',
  tagline: 'You focus on the code logic, we\'ll take care of formatting and finding errors !',
  favicon: 'img/favicon.ico',
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    }
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  plugins: [
    [
      'vercel-analytics',
      {
        debug: true,
        mode: 'auto',
      },
    ],
    [
      '@docusaurus/plugin-google-gtag',
      {
        trackingID: process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID,
        anonymizeIP: true,
      },
    ],
  ],
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'monthly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml'
        },
        docs: {
          routeBasePath: '/',
          lastVersion: 'current',
          versions: {
            current: {
              label: 'v5',
            },
            '4.0': {
              label: 'v4',
              path: 'v4',
            },
            '3.0': {
              label: 'v3',
              path: 'v3',
            },
            '2.0': {
              label: 'v2',
              path: 'v2',
            },
            '1.0': {
              label: 'v1',
              path: 'v1',
            },
            /* Deprecated @nish1896/eslint-config package */
            legacy: {
              label: 'Eslint v8',
              path: 'legacy',
              banner: 'none',
              badge: false,
            },
          },
        },
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    navbar: {
      logo: {
        alt: 'Nish1896 Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'html',
          position: 'right',
          value: `
            <a href="https://www.npmjs.com/package/@nish1896/eslint-flat-config" target="_blank" rel="noreferrer noopener" style="display:flex" aria-label="@nish1896/eslint-flat-config on npm">
              <svg viewBox="0 0 18 7" width="41" height="16" aria-hidden="true">
                <path fill="#CB3837" d="M0 0h18v6H9v1H5V6H0z"/>
                <path fill="#fff" d="M1 1v4h2V2h1v3h1V1zM6 1v5h2V5h2V1H6zm2 1h1v2H8V2zM11 1v4h2V2h1v3h1V2h1v3h1V1z"/>
              </svg>
            </a>
          `,
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/nishkohli96/eslint-config',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          html: `
            <div style="display:flex; justify-content:center; align-items:center; gap:16px;">
              <a href="https://github.com/nishkohli96" target="_blank" rel="noreferrer noopener" aria-label="Nishant's Github" style="color:var(--ifm-font-color-base)">
                <svg viewBox="0 0 16 16" width="40" height="40" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
                </svg>
              </a>
              <a href="https://instagram.com/nocturnal_nish" target="_blank" rel="noreferrer noopener" aria-label="Nishant's Instagram">
                <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
                  <defs>
                    <linearGradient id="footer-instagram" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0" stop-color="#fd5"/>
                      <stop offset=".5" stop-color="#ff543f"/>
                      <stop offset="1" stop-color="#c837ab"/>
                    </linearGradient>
                  </defs>
                  <rect width="24" height="24" rx="6" fill="url(#footer-instagram)"/>
                  <g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="5" y="5" width="14" height="14" rx="4"/>
                    <circle cx="12" cy="12" r="3.2"/>
                    <path d="M16.2 7.8h.01"/>
                  </g>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/nishkohli96/" target="_blank" rel="noreferrer noopener" aria-label="Nishant's Linkedin">
                <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
                  <rect width="24" height="24" rx="4" fill="#0a66c2"/>
                  <path fill="#fff" d="M5.5 9.5h2.8V19H5.5zM6.9 5a1.65 1.65 0 1 1 0 3.3 1.65 1.65 0 0 1 0-3.3zM10.2 9.5h2.7v1.3c.4-.7 1.4-1.5 2.8-1.5 2.9 0 3.4 1.9 3.4 4.4V19h-2.8v-4.7c0-1.1 0-2.5-1.6-2.5s-1.8 1.2-1.8 2.5V19h-2.7z"/>
                </svg>
              </a>
              <a href="https://nishkohli.in" target="_blank" rel="noreferrer noopener" aria-label="Nishant's Website">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#1e88e5" stroke-width="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <ellipse cx="12" cy="12" rx="4.5" ry="10"/>
                  <path d="M2.63 8.5h18.74M2.63 15.5h18.74"/>
                </svg>
              </a>
              <a href="mailto:nishantkohli96@gmail.com" target="_blank" rel="noreferrer noopener" aria-label="Email Nishant">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#e53935" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="4.5" width="20" height="15" rx="2.5"/>
                  <path d="m3 7 9 6.5L21 7"/>
                </svg>
              </a>
            </div>
          `
        },
      ],
      copyright: 'Made with ❤️ by Nish!!!!'
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark
    }
  } satisfies ThemeConfig,
};

export default config;
