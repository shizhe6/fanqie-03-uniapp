"use strict";
const common_vendor = require("../common/vendor.js");
function bookRecommendList() {
  const bookRecommendRef = common_vendor.ref();
  const onScrollToLower = () => {
    var _a;
    (_a = bookRecommendRef.value) == null ? void 0 : _a.handleScrollToLower();
  };
  return {
    bookRecommendRef,
    onScrollToLower
  };
}
const useBooks = () => {
  const booksRef = common_vendor.ref();
  const onScrollToLower = () => {
    var _a;
    (_a = booksRef.value) == null ? void 0 : _a.handleScrollToLower();
  };
  const restartHandleScrollToLower = () => {
    var _a;
    (_a = booksRef.value) == null ? void 0 : _a.restartHandleScrollToLower();
  };
  return {
    booksRef,
    onScrollToLower,
    restartHandleScrollToLower
  };
};
exports.bookRecommendList = bookRecommendList;
exports.useBooks = useBooks;
//# sourceMappingURL=../../.sourcemap/mp-weixin/composables/index.js.map
