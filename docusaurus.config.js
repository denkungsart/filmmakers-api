// @ts-check
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Filmmakers API Reference',
  tagline: 'Comprehensive documentation for the Filmmakers API.',
  favicon: 'img/favicon.png',

  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
    },
    faster: true,
  },

  url: 'https://api.filmmakers.eu',
  baseUrl: '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      // Writes llms.txt, llms-full.txt and a Markdown version of every page
      // into the build output (see docs/ai.md).
      'docusaurus-plugin-llms',
      {
        title: 'Filmmakers API',
        description:
          'Reference for the RESTful JSON API of Filmmakers (filmmakers.eu), a casting platform. It provides read access to actor and crew profiles, talent agencies, showreels and blog posts.',
        rootContent:
          'AI agents: read "Using the API with AI Agents" first. It explains how to handle the API key and how to work with the API. All endpoints are relative to the base URL https://www.filmmakers.eu/api/v1/.',
        fullRootContent:
          'AI agents: read "Using the API with AI Agents" first. It explains how to handle the API key and how to work with the API.',
        generateMarkdownFiles: true,
        excludeImports: true,
        pathTransformation: {ignorePaths: ['docs']},
        includeOrder: [
          'introduction.md',
          'quickstart.md',
          'authentication.md',
          'ai.md',
          'api-reference.md',
          'cors.md',
          'rate-limits.md',
          'pagination.md',
          'errors.md',
          'webhooks.md',
          'attributes.md',
          'actor-profiles.md',
          'crew-profiles.md',
          'talent-agencies.md',
          'blog-posts.md',
          'showreels.md',
          'showreel-media.md',
          'messages.md',
          'casting-calls.md',
          'changelog.md',
        ],
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
          editUrl:
            'https://github.com/denkungsart/filmmakers-api/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: '',
        logo: {
          alt: 'Filmmakers Logo',
          src: 'img/logo.svg',
          srcDark: 'img/logo-dark-mode.svg',
        },
        items: [
          {
            href: 'https://github.com/denkungsart/filmmakers-api',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'API Reference',
                to: '/',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Contact Support',
                href: 'https://www.filmmakers.eu/contact/new',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Back to Filmmakers',
                href: 'https://www.filmmakers.eu',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/denkungsart/filmmakers-api',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Filmmakers. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['ruby', 'php'],
      },
      algolia: {
        // The application ID provided by Algolia
        appId: '509MVS2GVZ',

        // Public API key: it is safe to commit it
        apiKey: '9ac84610cef87e63c1280d777da35154',

        indexName: 'api-filmmakers',
      },
    }),
};

export default config;
