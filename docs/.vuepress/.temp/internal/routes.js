export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/course-overview.html", { loader: () => import(/* webpackChunkName: "course-overview.html" */"E:/document/learning-work/zf-bigdata-ai-course/docs/.vuepress/.temp/pages/course-overview.html.js"), meta: {"title":"大数据及人工智能实战授课方案（电商实战）"} }],
  ["/get-started.html", { loader: () => import(/* webpackChunkName: "get-started.html" */"E:/document/learning-work/zf-bigdata-ai-course/docs/.vuepress/.temp/pages/get-started.html.js"), meta: {"title":"开始学习"} }],
  ["/instructors.html", { loader: () => import(/* webpackChunkName: "instructors.html" */"E:/document/learning-work/zf-bigdata-ai-course/docs/.vuepress/.temp/pages/instructors.html.js"), meta: {"title":"师资介绍"} }],
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"E:/document/learning-work/zf-bigdata-ai-course/docs/.vuepress/.temp/pages/index.html.js"), meta: {"title":"首页"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"E:/document/learning-work/zf-bigdata-ai-course/docs/.vuepress/.temp/pages/404.html.js"), meta: {"title":""} }],
]);

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateRoutes) {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
  }
  if (__VUE_HMR_RUNTIME__.updateRedirects) {
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ routes, redirects }) => {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  })
}
