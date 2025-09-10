"use strict";
const common_vendor = require("../common/vendor.js");
const services_login = require("../services/login.js");
const stores_user = require("../stores/user.js");
const utils_config = require("./config.js");
const http = (options) => {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      // 1.请求参数
      ...options,
      // 2.响应成功
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          if (options.url === "/auth/oauth2/token") {
            resolve({
              code: "1",
              msg: "登录成功",
              data: res.data
            });
          } else {
            resolve(res.data);
          }
        } else if (res.statusCode === 401 || res.statusCode === 424) {
          stores_user.clearUser();
          services_login.logoutAPI();
          common_vendor.index.navigateTo({ url: "/pages/login/index" });
        } else {
          common_vendor.index.showToast({
            icon: "none",
            title: res.data.msg || "请求错误"
          });
          reject(res);
        }
      },
      // 3.响应失败
      fail(err) {
        common_vendor.index.showToast({
          icon: "none",
          title: "网络错误，换个网络试试"
        });
        reject(err);
      }
    });
  });
};
const httpInterceptor = {
  // 拦截前触发
  invoke(options) {
    if (!options.url.startsWith("http")) {
      options.url = utils_config.baseURL + options.url;
    }
    options.header = options.header || {};
    options.timeout = 1e4;
    options.header.Authorization = getBasicAuth();
    if (options.url.includes("/auth/")) {
      options.header["Content-Type"] = utils_config.FORM_CONTENT_TYPE;
    }
  }
};
common_vendor.index.addInterceptor("request", httpInterceptor);
common_vendor.index.addInterceptor("uploadFile", httpInterceptor);
function getBasicAuth(basicAuth) {
  var _a, _b;
  if (!((_a = stores_user.userInfo.value) == null ? void 0 : _a.basicAuth)) {
    const model = "custom:custom";
    const uint8Array = new TextEncoder().encode(model);
    const arrayBuffer = uint8Array.buffer;
    return "Basic " + common_vendor.index.arrayBufferToBase64(arrayBuffer);
  } else {
    return `${(_b = stores_user.userInfo.value) == null ? void 0 : _b.basicAuth}`;
  }
}
exports.http = http;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/http.js.map
