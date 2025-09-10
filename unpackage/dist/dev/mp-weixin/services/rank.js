"use strict";
const utils_http = require("../utils/http.js");
const listRecommendBooksByRankIdAPI = (rankId) => {
  return utils_http.http({
    url: "/fanqie/bookRanksRelation/listRecommendBooksByRankId",
    method: "GET",
    data: {
      rankId
    }
  });
};
const queryAllRankListAPI = () => {
  return utils_http.http({
    url: "/fanqie/ranks/queryAllRankList",
    method: "GET"
  });
};
const pageBooksByRankAPI = (params, pageParams) => {
  return utils_http.http({
    url: "/fanqie/bookRanksRelation/pageBooksByRank",
    method: "GET",
    data: {
      current: pageParams.current,
      size: pageParams.size,
      parentRankId: params.parentRankId,
      rankId: params.rankId
    }
  });
};
exports.listRecommendBooksByRankIdAPI = listRecommendBooksByRankIdAPI;
exports.pageBooksByRankAPI = pageBooksByRankAPI;
exports.queryAllRankListAPI = queryAllRankListAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/rank.js.map
