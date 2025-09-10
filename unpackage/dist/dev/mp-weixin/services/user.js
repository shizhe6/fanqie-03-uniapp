"use strict";
const utils_http = require("../utils/http.js");
const getUserStatsAPI = () => {
  return utils_http.http({
    url: "/fanqie/userStats/getUserStats",
    method: "GET"
  });
};
exports.getUserStatsAPI = getUserStatsAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/user.js.map
