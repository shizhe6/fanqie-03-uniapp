"use strict";
const utils_http = require("../utils/http.js");
const listParagraphItemAPI = (currentChapterId) => {
  return utils_http.http({
    url: "/fanqie/paragraphs/listParagraphItem",
    method: "GET",
    data: {
      chapterId: currentChapterId
    }
  });
};
const listChapterItemAPI = (currentBookId) => {
  return utils_http.http({
    url: "/fanqie/chapters/listChapterItem",
    method: "GET",
    data: {
      bookId: currentBookId
    }
  });
};
const getReadChapterItemAPI = (currentBookId) => {
  return utils_http.http({
    url: "/fanqie/userBookReadHistory/getReadChapterItem",
    method: "GET",
    data: {
      bookId: currentBookId
    }
  });
};
const addReadChapterItemAPI = (bookId, chapterIndex) => {
  return utils_http.http({
    url: "/fanqie/userBookReadHistory/addReadChapterItem",
    method: "GET",
    data: {
      bookId,
      chapterIndex
    }
  });
};
const getBookInfoByIdAPI = (bookId) => {
  return utils_http.http({
    url: "/fanqie/books/getBookInfoById",
    method: "GET",
    data: {
      bookId
    }
  });
};
exports.addReadChapterItemAPI = addReadChapterItemAPI;
exports.getBookInfoByIdAPI = getBookInfoByIdAPI;
exports.getReadChapterItemAPI = getReadChapterItemAPI;
exports.listChapterItemAPI = listChapterItemAPI;
exports.listParagraphItemAPI = listParagraphItemAPI;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/book.js.map
