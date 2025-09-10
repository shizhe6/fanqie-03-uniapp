"use strict";
const utils_http = require("../utils/http.js");
const listOneTwoCategoryAPI = () => {
  return utils_http.http({
    url: "/fanqie/categories/listOneTwoCategory",
    method: "GET"
  });
};
const listTwoThreeCategoryAPI = (categoryId) => {
  return utils_http.http({
    url: "/fanqie/categories/listTwoThreeCategory",
    method: "GET",
    data: { categoryId }
  });
};
const listThreeCategoryAPI = (parentId) => {
  return utils_http.http({
    url: "/fanqie/categories/listThreeCategory",
    method: "GET",
    data: { parentId }
  });
};
exports.listOneTwoCategoryAPI = listOneTwoCategoryAPI;
exports.listThreeCategoryAPI = listThreeCategoryAPI;
exports.listTwoThreeCategoryAPI = listTwoThreeCategoryAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/category.js.map
