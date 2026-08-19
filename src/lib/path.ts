function baseRoot() {
  const base = import.meta.env.BASE_URL;
  return base.endsWith('/') ? base.slice(0, -1) : base;
}

/** 把站内路径接上 `site.base`，GitHub Pages 子路径部署时才不会断。 */
export function withBase(path: string) {
  const root = baseRoot();
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const joined = `${root}${normalized === '/' && root ? '' : normalized}${hash}`;
  return joined.length > 0 ? joined : '/';
}

/** 去掉 BASE_URL 前缀，方便和配置里的 href 比较。 */
export function withoutBase(pathname: string) {
  const root = baseRoot();
  if (!root) return pathname || '/';
  if (pathname === root) return '/';
  if (pathname.startsWith(`${root}/`)) {
    const stripped = pathname.slice(root.length);
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return pathname;
}
