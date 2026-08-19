/**
 * 单一配置入口。Fork 之后优先改这个文件，再换博客 Markdown。
 * 页面组件从这里读数据，不要把人名、签名、项目写死在组件里。
 */
export const site = {
  name: '胡国东',
  author: '胡国东',
  lang: 'zh-CN',
  /** 首页第一屏签名。示例内容锁定此句；换成你的站时改这里即可。 */
  signature: '写，是为了想明白。做，是为了经得起看。',
  /** TODO: 换成真实域名（sitemap / RSS / OG 会用到） */
  url: 'https://example.com',
  /** GitHub 项目页部署时改成 '/仓库名'；自定义域名或 username.github.io 保持 '/' */
  base: '/',
  description:
    '写代码，也写字。进门先看人，项目只是桌上的作品。',
  /** TODO: 换成真实邮箱 */
  email: 'hello@example.com',
  defaultTheme: 'light' as const,
  socials: [
    { label: 'GitHub', href: 'https://github.com/huguodong' },
  ] as const,
  nav: [
    { label: '此刻', href: '/#now' },
    { label: '作品', href: '/#works' },
    { label: '写作', href: '/writing' },
    { label: '关于', href: '/#about' },
  ] as const,
  now: {
    eyebrow: '此刻',
    heading: '正在做什么',
    body: '在把能长期用的后台工具做扎实。框架、表、权限——都是给后来的人少踩坑的那种。能力不靠进度条，看下面三件作品就够。',
  },
  about: {
    eyebrow: '关于',
    heading: '我是谁',
    body: '写代码，也写字。写是为了把问题从嘴里拿到纸上；做是为了过几个月打开还不脸红。若要联系，写信即可。',
  },
  works: {
    eyebrow: '桌上',
    heading: '作品',
    intro: '并陈三件。一句人话，链接在。打开看，比听我讲有用。',
    items: [
      {
        title: 'TenonAdmin',
        summary: '给 .NET 后台一个能长着长的骨架。文档在，打开就能看。',
        github: 'https://github.com/Tenon-Net/TenonAdmin',
        demo: 'https://tenon.52moyu.net',
        demoLabel: '文档',
        featured: true,
      },
      {
        title: 'SimpleAdmin',
        summary: '另一条更直的后台路，少仪式，把常见需求收干净。',
        github: 'https://github.com/DotNet-MoYu/SimpleAdmin',
        featured: false,
      },
      {
        title: 'tenon-naive-pro-table',
        summary: '复杂表格不该每页从零搓。收成一块，拿来就能用。',
        github: 'https://github.com/Tenon-Net/tenon-naive-pro-table',
        featured: false,
      },
    ],
  },
  writing: {
    eyebrow: '纸上',
    heading: '写作',
    intro: '正本就在这个站。下面四篇是迁入前的占位草稿，以后从博客园精选换进来。',
    empty: '还没有已发布的文章。',
  },
  footer: {
    note: '纸上想明白，桌上经得起看。',
  },
  ui: {
    featured: '代表作',
    github: 'GitHub',
    demo: 'Demo',
    email: '邮箱',
    rss: 'RSS',
    writingAll: '全部文章',
    draft: '草稿',
    home: '首页',
    lampToDark: '开灯，看夜书房',
    lampToLight: '关灯，回白纸',
    skip: '跳到正文',
  },
  eggs: {
    terminal: {
      title: 'scratch',
      hint: '连点名字五下，或输入 Konami 码',
      prompt: '$',
      lines: [
        { cmd: 'whoami', out: '胡国东' },
        { cmd: 'why', out: '写，是为了想明白。做，是为了经得起看。' },
        { cmd: 'now', out: '把能长期用的东西做扎实，少宣布，多经得起看。' },
        { cmd: 'mail', out: 'hello@example.com' },
      ],
    },
  },
} as const;

export type Site = typeof site;
export type WorkItem = (typeof site.works.items)[number];
