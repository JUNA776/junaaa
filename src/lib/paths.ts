// 内容和计划文件统一保存站内根路径。渲染时才加上 Pages 的项目路径。
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  return basePath + path;
}
