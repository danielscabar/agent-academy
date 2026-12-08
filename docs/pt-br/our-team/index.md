---
lastUpdated: false
---
<!-- markdownlint-disable MD003 -->
<!-- markdownlint-disable MD022 -->
<!-- markdownlint-disable MD041 -->
<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  {
    avatar: 'https://www.github.com/aprildunnam.png',
    name: 'April Dunnam',
    title: 'Defensora de nuvem principal',
    links: [
      { icon: 'github', link: 'https://github.com/aprildunnam' },
      { icon: 'twitter', link: 'https://twitter.com/aprildunnam' },
      { icon: 'linkedin', link: 'https://linkedin.com/in/aprildunnam' }
    ]
  },
  {
    avatar: 'https://www.github.com/elaizabenitez.png',
    name: 'Elaiza Benitez',
    title: 'Defensora de nuvem sênior',
    links: [
      { icon: 'github', link: 'https://github.com/elaizabenitez' },
      { icon: 'twitter', link: 'https://twitter.com/benitezhere' },
      { icon: 'linkedin', link: 'https://linkedin.com/in/elaiza-benitez' }
    ]
  },
  {
    avatar: 'https://www.github.com/laskewitz.png',
    name: 'Daniel Laskewitz',
    title: 'Defensor de nuvem principal',
    links: [
      { icon: 'github', link: 'https://github.com/laskewitz' },
      { icon: 'twitter', link: 'https://twitter.com/laskewitz' },
      { icon: 'linkedin', link: 'https://linkedin.com/in/laskewitz' }
    ]
  },
  {
    avatar: 'https://www.github.com/scottdurow.png',
    name: 'Scott Durow',
    title: 'Defensor de nuvem sênior',
    links: [
      { icon: 'github', link: 'https://github.com/scottdurow' },
      { icon: 'twitter', link: 'https://twitter.com/scottdurow' },
      { icon: 'linkedin', link: 'https://linkedin.com/in/scottdurow' }
    ]
  }
]
</script>

# Nossa equipe {#our-team}

Conheça a equipe por trás da Agent Academy! 👋

<VPTeamMembers size="small" :members />
