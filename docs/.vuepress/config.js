import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'

export default defineUserConfig({
  lang: 'zh-CN',

  title: '政法大学大数据&人工智能企业实战课程',
  description: '政法大学大数据与人工智能技术学习平台',

  theme: defaultTheme({
    logo: 'https://vuejs.press/images/hero.png',

    navbar: [
      { text: '首页', link: '/' },
      { text: '开始学习', link: '/get-started' },
      { text: '课程方案', link: '/course-overview' },
      { text: '师资介绍', link: '/instructors' }
    ],
  }),

  bundler: viteBundler(),
})
