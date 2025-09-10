"use strict";
const utils_http = require("../utils/http.js");
const loginAPI = (data) => {
  return utils_http.http({
    url: "/auth/oauth2/token",
    method: "POST",
    data
  });
};
const logoutAPI = () => {
  return utils_http.http({
    url: "/auth/token/logout",
    method: "DELETE"
  });
};
const getUserInfoAPI = () => {
  return utils_http.http({
    url: "/admin/tocCustom/info",
    method: "GET"
  });
};
const registerAPI = (params) => {
  return utils_http.http({
    url: "/admin/register/custom",
    method: "POST",
    data: params
  });
};
exports.getUserInfoAPI = getUserInfoAPI;
exports.loginAPI = loginAPI;
exports.logoutAPI = logoutAPI;
exports.registerAPI = registerAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/login.js.map
