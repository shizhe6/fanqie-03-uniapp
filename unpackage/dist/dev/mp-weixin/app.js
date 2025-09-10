"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/login/index.js";
  "./pages/login/forget-password.js";
  "./pages/bookstore/index.js";
  "./pages/my/index.js";
  "./pages/my/setting/index.js";
  "./pages/category/index.js";
  "./pages/bookshelf/index.js";
  "./pages/rank/index.js";
  "./pages/search/index.js";
  "./pages/category/categorySearch.js";
  "./pages/book/index.js";
  "./pages/book/chapter.js";
  "./pages/review/index.js";
  "./pages/my/info/index.js";
  "./pages/author/index.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:10", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
