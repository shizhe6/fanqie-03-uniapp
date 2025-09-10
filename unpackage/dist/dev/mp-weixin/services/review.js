"use strict";
const utils_http = require("../utils/http.js");
const addCommentAPI = (data) => {
  return utils_http.http({
    url: "/fanqie/userComments/addComment",
    method: "POST",
    data
  });
};
const checkCommentedAPI = (data) => {
  return utils_http.http({
    url: "/fanqie/userComments/checkCommented",
    method: "GET",
    data
  });
};
const likeReviewAPI = (id) => {
  return utils_http.http({
    url: "/fanqie/userComments/likeReview",
    method: "GET",
    data: {
      id
    }
  });
};
const unLikeReviewAPI = (id) => {
  return utils_http.http({
    url: "/fanqie/userComments/unLikeReview",
    method: "GET",
    data: {
      id
    }
  });
};
const pageReviewsAPI = (param, pageParams) => {
  return utils_http.http({
    url: "/fanqie/userComments/pageReviews",
    method: "GET",
    data: {
      current: pageParams.current,
      size: pageParams.size,
      bookId: param.bookId
    }
  });
};
exports.addCommentAPI = addCommentAPI;
exports.checkCommentedAPI = checkCommentedAPI;
exports.likeReviewAPI = likeReviewAPI;
exports.pageReviewsAPI = pageReviewsAPI;
exports.unLikeReviewAPI = unLikeReviewAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/review.js.map
