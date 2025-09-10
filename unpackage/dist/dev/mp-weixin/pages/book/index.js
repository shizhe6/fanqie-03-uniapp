"use strict";
const common_vendor = require("../../common/vendor.js");
const services_book = require("../../services/book.js");
const services_author = require("../../services/author.js");
const utils_config = require("../../utils/config.js");
const services_bookshelf = require("../../services/bookshelf.js");
const services_review = require("../../services/review.js");
const services_global = require("../../services/global.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_popup_dialog2 = common_vendor.resolveComponent("uni-popup-dialog");
  (_easycom_uni_load_more2 + _easycom_uni_popup2 + _easycom_uni_icons2 + _easycom_uni_easyinput2 + _easycom_uni_popup_dialog2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_popup_dialog = () => "../../uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_popup + _easycom_uni_icons + _easycom_uni_easyinput + _easycom_uni_popup_dialog)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  props: {
    bookId: {}
  },
  setup(__props) {
    const isExpanded = common_vendor.ref(true);
    const inputDialogRef = common_vendor.ref();
    const ratingDialogRef = common_vendor.ref();
    const searchKeyword = common_vendor.ref("");
    const isCommentFlag = common_vendor.ref(false);
    const score = common_vendor.ref(0);
    const bookInfo = common_vendor.ref();
    const authorInfo = common_vendor.ref({
      id: 0,
      name: "",
      avatar: "",
      bookCount: 0,
      fansCount: 0,
      likeCount: 0
    });
    const props = __props;
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    const currentBookId = common_vendor.ref(0);
    const isInBookShelfFlag = common_vendor.ref(false);
    const topPopup = common_vendor.ref();
    const descriptionPopup = common_vendor.ref();
    const descriptionPopupFlag = common_vendor.ref(false);
    const topPopupFlag = common_vendor.ref(false);
    const isFan = common_vendor.ref(false);
    const finish = common_vendor.ref(false);
    const reviewData = common_vendor.ref([]);
    const pageParams = {
      current: 1,
      size: 3
    };
    const handleClear = () => {
      searchKeyword.value = "";
    };
    const handleShowTop = () => {
      if (topPopupFlag.value) {
        topPopup.value.close();
        topPopupFlag.value = false;
      } else {
        topPopup.value.open();
        topPopupFlag.value = true;
      }
    };
    const handleOpenInputDialog = () => {
      var _a;
      (_a = inputDialogRef.value) == null ? void 0 : _a.open();
    };
    const handleSetScore = (value) => {
      score.value = value;
    };
    const handleShowDescriptionPopup = () => {
      isExpanded.value = !isExpanded.value;
      if (descriptionPopupFlag.value) {
        descriptionPopup.value.close();
        descriptionPopupFlag.value = false;
      } else {
        descriptionPopup.value.open();
        descriptionPopupFlag.value = true;
      }
    };
    const handleGoToReview = () => {
      common_vendor.index.navigateTo({
        url: "/pages/review/index?bookId=" + props.bookId
      });
    };
    const handleGoChapter = () => {
      var _a;
      common_vendor.index.navigateTo({
        url: `/pages/book/chapter?bookId=${(_a = bookInfo.value) == null ? void 0 : _a.id}`
      });
    };
    const handleNavigateBack = () => {
      common_vendor.index.navigateBack({
        delta: 1
      });
    };
    const handleDialogInputConfirm = async (value) => {
      await services_review.addCommentAPI({
        bookId: currentBookId.value,
        commentContent: searchKeyword.value,
        wordCount: searchKeyword.value.length,
        score: score.value * 2
      }).then((res) => {
        common_vendor.index.showToast({
          title: "评论成功",
          icon: "success"
        });
        score.value = 0;
        searchKeyword.value = "";
        checkCommented();
      });
    };
    const checkCommented = async () => {
      await services_review.checkCommentedAPI({
        bookId: currentBookId.value
      }).then((res) => {
        if (res.data) {
          isCommentFlag.value = true;
        }
      });
    };
    const queryBookShelfByBookIdData = async (bookId) => {
      services_bookshelf.getBookShelfByIdAPI(bookId).then((res) => {
        if (res.data) {
          isInBookShelfFlag.value = true;
        }
      });
    };
    const queryBookInfoByBookIdData = async (bookId) => {
      services_book.getBookInfoByIdAPI(bookId).then((res) => {
        bookInfo.value = res.data;
      });
    };
    const queryAuthorInfoByBookIdData = async (bookId) => {
      await services_author.queryAuthorInfoByBookIdAPI(bookId).then((res) => {
        authorInfo.value = res.data;
      });
    };
    const handleAddBookShelf = async () => {
      await services_bookshelf.addBookShelfAPI(currentBookId.value).then((res) => {
        common_vendor.index.showToast({
          title: "加入书架成功",
          icon: "success"
        });
      });
      await queryBookShelfByBookIdData(currentBookId.value);
    };
    const pageGetReviewListData = async () => {
      const queryParams = common_vendor.ref({
        bookId: props.bookId
      });
      await services_global.commonPageQueryData(
        services_review.pageReviewsAPI,
        reviewData,
        finish,
        isLoading,
        pageParams,
        queryParams
      );
    };
    const handleAddFanAuthor = async () => {
      if (authorInfo.value != null) {
        await services_author.addAuthorFanAPI(authorInfo.value.name).then((res) => {
          common_vendor.index.showToast({
            title: "关注成功",
            icon: "success"
          });
        });
        await checkAuthorFanData();
      }
    };
    const handleCancelFanAuthor = async () => {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定取消关注吗？",
        success: async (res) => {
          if (res.confirm) {
            await services_author.cancelAuthorFanAPI(authorInfo.value.name).then((res2) => {
              common_vendor.index.showToast({
                title: "取消关注成功",
                icon: "success"
              });
            });
            await checkAuthorFanData();
          }
        }
      });
    };
    const checkAuthorFanData = async () => {
      var _a;
      if ((_a = authorInfo.value) == null ? void 0 : _a.name) {
        services_author.checkAuthorFanAPI(authorInfo.value.name).then((res) => {
          isFan.value = res.data;
        });
      }
    };
    const handleNavigateToAuthor = (authorName) => {
      common_vendor.index.navigateTo({
        url: "/pages/author/index?authorName=" + authorName
      });
    };
    common_vendor.onLoad(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      currentBookId.value = props.bookId;
      await queryBookInfoByBookIdData(currentBookId.value);
      await queryAuthorInfoByBookIdData(currentBookId.value);
      await queryBookShelfByBookIdData(currentBookId.value);
      await checkCommented();
      await pageGetReviewListData();
      await checkAuthorFanData();
      common_vendor.index.setNavigationBarTitle({
        title: ""
      });
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: common_vendor.o(handleNavigateBack),
        d: common_vendor.t(isInBookShelfFlag.value ? "已加入书架" : "加入书架"),
        e: common_vendor.o(($event) => !isInBookShelfFlag.value ? handleAddBookShelf() : null),
        f: common_vendor.t(isCommentFlag.value ? "已评分" : "评分"),
        g: common_vendor.o(($event) => !isCommentFlag.value ? handleOpenInputDialog() : null),
        h: common_vendor.index.getWindowInfo().safeAreaInsets.bottom + "px",
        i: common_vendor.sr(topPopup, "8cd74f34-1", {
          "k": "topPopup"
        }),
        j: common_vendor.p({
          type: "top",
          maskClick: true,
          isMask: true,
          maskBackgroundColor: "none"
        }),
        k: `${common_vendor.unref(utils_config.baseURL)}${(_a = bookInfo.value) == null ? void 0 : _a.image}`,
        l: common_vendor.t((_b = bookInfo.value) == null ? void 0 : _b.name),
        m: `${common_vendor.unref(utils_config.baseURL)}${(_c = authorInfo.value) == null ? void 0 : _c.avatar}`,
        n: common_vendor.t((_d = authorInfo.value) == null ? void 0 : _d.name),
        o: common_vendor.o(($event) => {
          var _a2;
          return handleNavigateToAuthor(((_a2 = authorInfo.value) == null ? void 0 : _a2.name) || "");
        }),
        p: common_vendor.t(isFan.value ? "取消关注" : "关注"),
        q: common_vendor.o(($event) => isFan.value ? handleCancelFanAuthor() : handleAddFanAuthor()),
        r: common_vendor.index.getWindowInfo().safeAreaInsets.bottom + 50 + "px",
        s: common_vendor.t((_e = bookInfo.value) == null ? void 0 : _e.score),
        t: common_vendor.t((_f = bookInfo.value) == null ? void 0 : _f.scoreNum),
        v: common_vendor.t((((_g = bookInfo.value) == null ? void 0 : _g.hot) || 0) / 1e4),
        w: common_vendor.t((((_h = bookInfo.value) == null ? void 0 : _h.wordCount) || 0) / 1e4),
        x: common_vendor.f(3, (tag, k0, i0) => {
          return {
            a: tag
          };
        }),
        y: common_vendor.t((_j = (_i = bookInfo.value) == null ? void 0 : _i.description) == null ? void 0 : _j.slice(0, 40)),
        z: common_vendor.o(handleShowDescriptionPopup),
        A: common_vendor.o(handleGoToReview),
        B: common_vendor.f(reviewData.value, (item, k0, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${item == null ? void 0 : item.userAvatar}`,
            b: common_vendor.t(item == null ? void 0 : item.userName),
            c: common_vendor.t(item == null ? void 0 : item.createTime),
            d: common_vendor.f((item == null ? void 0 : item.score) / 2, (star, k1, i1) => {
              return {
                a: star,
                b: "8cd74f34-2-" + i0 + "-" + i1
              };
            }),
            e: common_vendor.f(5 - (item == null ? void 0 : item.score) / 2, (star, k1, i1) => {
              return {
                a: star,
                b: "8cd74f34-3-" + i0 + "-" + i1
              };
            }),
            f: common_vendor.t(item == null ? void 0 : item.commentContent),
            g: item.id
          };
        }),
        C: common_vendor.p({
          type: "star-filled",
          size: "16",
          color: "#FFD700"
        }),
        D: common_vendor.p({
          type: "star-filled",
          size: "16",
          color: "#e1e1e1"
        }),
        E: common_vendor.o(handleGoChapter),
        F: common_vendor.o(handleShowTop)
      }, {
        G: common_vendor.f(5, (star, index, i0) => {
          return {
            a: common_vendor.t(score.value > index ? "★" : "☆"),
            b: index,
            c: common_vendor.o(($event) => handleSetScore(index + 1), index),
            d: score.value > index ? 1 : ""
          };
        }),
        H: common_vendor.o(handleClear),
        I: common_vendor.o(($event) => searchKeyword.value = $event),
        J: common_vendor.p({
          prefixIcon: "chatboxes",
          placeholder: "请输入评论",
          modelValue: searchKeyword.value
        }),
        K: common_vendor.sr(ratingDialogRef, "8cd74f34-5,8cd74f34-4", {
          "k": "ratingDialogRef"
        }),
        L: common_vendor.o(handleDialogInputConfirm),
        M: common_vendor.p({
          mode: "input",
          title: "评分与评论",
          value: "",
          placeholder: "请输入评论内容"
        }),
        N: common_vendor.sr(inputDialogRef, "8cd74f34-4", {
          "k": "inputDialogRef"
        }),
        O: common_vendor.p({
          type: "dialog"
        }),
        P: common_vendor.t((_k = bookInfo.value) == null ? void 0 : _k.description),
        Q: common_vendor.sr(descriptionPopup, "8cd74f34-7", {
          "k": "descriptionPopup"
        }),
        R: common_vendor.p({
          type: "bottom",
          maskClick: true,
          isMask: true,
          maskBackgroundColor: "transparent",
          backgroundColor: "#e5e5e5",
          borderRadius: "10px 0px"
        })
      });
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/book/index.js.map
