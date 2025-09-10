"use strict";
const utils_http = require("../utils/http.js");
const pageBooksByCategoryAPI = (params, pageParams) => {
  return utils_http.http({
    url: "/fanqie/books/pageBooksByCategory",
    method: "GET",
    data: {
      current: pageParams.current,
      size: pageParams.size,
      searchName: params.name,
      tagList: params.tagList,
      searchBookWordCountType: params.wordCount,
      searchBookStatusType: params.status,
      searchBookType: params.type
    }
  });
};
const queryHotSearchListAPI = () => {
  return utils_http.http({
    url: "/fanqie/bookRanksRelation/queryHotSearchList",
    method: "GET"
  });
};
const querySearchHistoryAPI = () => {
  return utils_http.http({
    url: "/fanqie/searchHistory/querySearchHistory",
    method: "GET"
  });
};
const queryRecommendSearchNameAPI = (searchKeyword) => {
  return utils_http.http({
    url: "/fanqie/books/queryRecommendSearchName",
    method: "GET",
    data: {
      name: searchKeyword
    }
  });
};
const pageQueryBookBySearchKeywordAPI = (params, pageParams) => {
  return utils_http.http({
    url: "/fanqie/books/pageQueryBookBySearchKeyword",
    method: "GET",
    data: {
      current: pageParams.current,
      size: pageParams.size,
      name: params.bookName
    }
  });
};
const querySearchBookApi = (searchKeyword) => {
  return utils_http.http({
    url: "/fanqie/books/querySearchBook",
    method: "GET",
    data: {
      name: searchKeyword
    }
  });
};
exports.pageBooksByCategoryAPI = pageBooksByCategoryAPI;
exports.pageQueryBookBySearchKeywordAPI = pageQueryBookBySearchKeywordAPI;
exports.queryHotSearchListAPI = queryHotSearchListAPI;
exports.queryRecommendSearchNameAPI = queryRecommendSearchNameAPI;
exports.querySearchBookApi = querySearchBookApi;
exports.querySearchHistoryAPI = querySearchHistoryAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/search.js.map
