"use strict";
const utils_http = require("../utils/http.js");
const querySearchRecommendAPI = () => {
  return ["重生之我在ktv当少爷", "天榜", "人在现实，横推主天", "诸天万界之主"];
};
const pageRecommendsAPI = (sourceType, pageParams) => {
  return utils_http.http({
    url: "/fanqie/books/page",
    method: "GET",
    data: {
      current: pageParams.current,
      size: pageParams.size
    }
  });
};
exports.pageRecommendsAPI = pageRecommendsAPI;
exports.querySearchRecommendAPI = querySearchRecommendAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/bookstore.js.map
