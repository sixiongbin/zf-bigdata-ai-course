import { CodeTabs } from "E:/document/learning-work/zf-bigdata-ai-course/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/CodeTabs.js";
import { Tabs } from "E:/document/learning-work/zf-bigdata-ai-course/node_modules/@vuepress/plugin-markdown-tab/lib/client/components/Tabs.js";
import "E:/document/learning-work/zf-bigdata-ai-course/node_modules/@vuepress/plugin-markdown-tab/lib/client/styles/vars.css";

export default {
  enhance: ({ app }) => {
    app.component("CodeTabs", CodeTabs);
    app.component("Tabs", Tabs);
  },
};
