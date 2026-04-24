import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'mbtech-nl',
  description: 'Utility libraries and shared tooling.',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Related orgs', link: '/related' },
    ],
    sidebar: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Related orgs', link: '/related' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/mbtech-nl' }],
    footer: {
      message:
        'Released under the MIT License where applicable. <a href="https://github.com/sponsors/mannes" rel="noopener noreferrer">Sponsor on GitHub</a>',
      copyright: 'Copyright © mbtech-nl',
    },
    search: { provider: 'local' },
  },
});
