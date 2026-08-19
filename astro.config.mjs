// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

export default defineConfig({
  // TODO: 部署前把 src/config/site.ts 的 url 换成真实域名；也可用环境变量覆盖
  site: process.env.PUBLIC_SITE_URL || site.url,
  base: site.base,
  output: 'static',
  trailingSlash: 'never',
});
