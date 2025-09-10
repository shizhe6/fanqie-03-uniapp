"use strict";
const common_vendor = require("../../common/vendor.js");
const services_book = require("../../services/book.js");
const services_global = require("../../services/global.js");
const services_review = require("../../services/review.js");
const utils_config = require("../../utils/config.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_load_more2 + _easycom_uni_icons2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_icons)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  props: {
    bookId: {}
  },
  setup(__props) {
    const props = __props;
    const activeFilter = common_vendor.ref("全部");
    const FILTER_MAP = {
      1: "全部",
      2: "最新",
      3: "最多赞",
      4: "长评"
    };
    const bookInfo = common_vendor.ref();
    const reviewData = common_vendor.ref([]);
    const finish = common_vendor.ref(false);
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    const pageParams = {
      current: 1,
      size: 8
    };
    const handleFilter = (filter) => {
      activeFilter.value = filter;
      pageParams.current = 1;
      handlePageGetReviewList();
    };
    common_vendor.onLoad(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      await handlePageGetReviewList();
      await queryBookInfoById();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    const handlePageGetReviewList = async () => {
      const queryParams = common_vendor.ref({
        bookId: props.bookId,
        filter: Object.keys(FILTER_MAP).find((key) => FILTER_MAP[key] === activeFilter.value)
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
    const handleLikeReview = async (id) => {
      await services_review.likeReviewAPI(id);
      handlePageGetReviewList();
    };
    const handleUnlikeReview = async (id) => {
      await services_review.unLikeReviewAPI(id);
      handlePageGetReviewList();
    };
    const queryBookInfoById = async () => {
      const res = await services_book.getBookInfoByIdAPI(props.bookId);
      bookInfo.value = res.data;
    };
    const getStarsDisplay = (score) => {
      const lightStars = getLightStarCount(score);
      const darkStars = 5 - getLightStarCount(score);
      return "★".repeat(lightStars) + "☆".repeat(darkStars);
    };
    const getLightStarCount = (score) => {
      return Math.floor(score / 2);
    };
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: common_vendor.t((_a = bookInfo.value) == null ? void 0 : _a.score),
        d: common_vendor.t((_b = bookInfo.value) == null ? void 0 : _b.scoreNum),
        e: common_vendor.f(getLightStarCount(((_c = bookInfo.value) == null ? void 0 : _c.score) || 0), (lightStar, k0, i0) => {
          return {
            a: lightStar,
            b: "f0cfb717-1-" + i0
          };
        }),
        f: common_vendor.p({
          type: "star-filled",
          size: "16",
          color: "#FFD700"
        }),
        g: common_vendor.f(5 - getLightStarCount(((_d = bookInfo.value) == null ? void 0 : _d.score) || 0), (emptyStar, k0, i0) => {
          return {
            a: emptyStar,
            b: "f0cfb717-2-" + i0
          };
        }),
        h: common_vendor.p({
          type: "star-filled",
          size: "16",
          color: "#e1e1e1"
        }),
        i: common_vendor.f(FILTER_MAP, (value, key, i0) => {
          return {
            a: common_vendor.t(value),
            b: key,
            c: activeFilter.value === value ? 1 : "",
            d: common_vendor.o(($event) => handleFilter(value), key)
          };
        }),
        j: common_vendor.f(reviewData.value, (review, index, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${review.userAvatar}`,
            b: common_vendor.t(review.userName),
            c: common_vendor.t(review.createTime),
            d: common_vendor.t(review.commentContent),
            e: common_vendor.t(getStarsDisplay(review.score)),
            f: common_vendor.t(review.remark),
            g: "f0cfb717-3-" + i0,
            h: common_vendor.t(review.likeCount),
            i: common_vendor.o(($event) => handleLikeReview((review == null ? void 0 : review.id) || 0), index),
            j: "f0cfb717-4-" + i0,
            k: common_vendor.t(review.dislikeCount),
            l: common_vendor.o(($event) => handleUnlikeReview((review == null ? void 0 : review.id) || 0), index),
            m: index
          };
        }),
        k: common_vendor.p({
          type: "hand-up",
          size: "15"
        }),
        l: common_vendor.p({
          type: "hand-down",
          size: "15"
        }),
        m: common_vendor.o(handlePageGetReviewList)
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f0cfb717"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/review/index.js.map
