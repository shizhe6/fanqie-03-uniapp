"use strict";
const utils_http = require("../utils/http.js");
const getAuthorInfoAPI = (authorName) => {
  return utils_http.http({
    url: "/fanqie/author/getAuthorInfo",
    method: "GET",
    data: {
      authorName
    }
  });
};
const queryAuthorInfoByBookIdAPI = (bookId) => {
  return utils_http.http({
    url: "/fanqie/author/queryAuthorInfoByBookId",
    method: "GET",
    data: {
      bookId
    }
  });
};
const addAuthorFanAPI = (authorName) => {
  return utils_http.http({
    url: "/fanqie/authorFans/addAuthorFan",
    method: "POST",
    data: {
      authorName
    }
  });
};
const cancelAuthorFanAPI = (authorName) => {
  return utils_http.http({
    url: "/fanqie/authorFans/cancelAuthorFan",
    method: "POST",
    data: {
      authorName
    }
  });
};
const checkAuthorFanAPI = (authorName) => {
  return utils_http.http({
    url: `/fanqie/authorFans/checkAuthorFan?authorName=${authorName}`,
    method: "GET"
  });
};
const getAuthorBooksAPI = (authorName) => {
  return utils_http.http({
    url: `/fanqie/authorBook/getAuthorBooks?authorName=${authorName}`,
    method: "GET"
  });
};
const listAuthorFansAPI = (authorName) => {
  return utils_http.http({
    url: `/fanqie/authorFans/listAuthorFans?authorName=${authorName}`,
    method: "GET"
  });
};
exports.addAuthorFanAPI = addAuthorFanAPI;
exports.cancelAuthorFanAPI = cancelAuthorFanAPI;
exports.checkAuthorFanAPI = checkAuthorFanAPI;
exports.getAuthorBooksAPI = getAuthorBooksAPI;
exports.getAuthorInfoAPI = getAuthorInfoAPI;
exports.listAuthorFansAPI = listAuthorFansAPI;
exports.queryAuthorInfoByBookIdAPI = queryAuthorInfoByBookIdAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/author.js.map
