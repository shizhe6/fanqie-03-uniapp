"use strict";
const utils_http = require("../utils/http.js");
const listBookShelfAPI = () => {
  return utils_http.http({
    url: "/fanqie/bookShelf/listBookShelf",
    method: "GET"
  });
};
const addBookShelfAPI = (bookId) => {
  return utils_http.http({
    url: "/fanqie/bookShelf/addBookShelf",
    method: "GET",
    data: {
      bookId
    }
  });
};
const getBookShelfByIdAPI = (bookId) => {
  return utils_http.http({
    url: "/fanqie/bookShelf/getBookShelfById",
    method: "GET",
    data: {
      bookId
    }
  });
};
exports.addBookShelfAPI = addBookShelfAPI;
exports.getBookShelfByIdAPI = getBookShelfByIdAPI;
exports.listBookShelfAPI = listBookShelfAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/bookshelf.js.map
