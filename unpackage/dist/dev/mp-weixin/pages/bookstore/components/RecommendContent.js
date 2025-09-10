"use strict";
const common_vendor = require("../../../common/vendor.js");
const composables_index = require("../../../composables/index.js");
const services_rank = require("../../../services/rank.js");
const utils_config = require("../../../utils/config.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_ZfCommonBookRecommend2 = common_vendor.resolveComponent("ZfCommonBookRecommend");
  (_easycom_uni_load_more2 + _easycom_ZfCommonBookRecommend2)();
}
const _easycom_uni_load_more = () => "../../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_ZfCommonBookRecommend = () => "../../../components/ZfCommonBookRecommend.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_ZfCommonBookRecommend)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "RecommendContent",
  setup(__props) {
    const { bookRecommendRef, onScrollToLower } = composables_index.bookRecommendList();
    const activeRankIndex = common_vendor.ref(0);
    const rankBooksData = common_vendor.ref([]);
    const isLoading = common_vendor.ref(false);
    const rankTitleData = common_vendor.ref([]);
    const isLoadingStatus = common_vendor.ref("more");
    common_vendor.onMounted(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      try {
        const rankRes = await services_rank.queryAllRankListAPI();
        rankTitleData.value = rankRes.data;
        if (rankTitleData.value.length > 0) {
          const booksRes = await services_rank.listRecommendBooksByRankIdAPI(rankTitleData.value[0].id);
          rankBooksData.value = booksRes.data;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/bookstore/components/RecommendContent.vue:100", "加载数据失败:", error);
      } finally {
        setTimeout(() => {
          isLoading.value = false;
          isLoadingStatus.value = "more";
        }, 100);
      }
    });
    const handleRankSwitch = (index) => {
      activeRankIndex.value = index;
      services_rank.listRecommendBooksByRankIdAPI(rankTitleData.value[index].id).then((res) => {
        rankBooksData.value = res.data;
      }).catch((error) => {
        common_vendor.index.__f__("error", "at pages/bookstore/components/RecommendContent.vue:123", "切换榜单失败:", error);
      });
    };
    const currentPagedBooks = common_vendor.computed(() => {
      const pageSize = 4;
      const currentItems = rankBooksData.value;
      const resultArray = [];
      for (let i = 0; i < currentItems.length; i++) {
        const chunkIndex = Math.floor(i / pageSize);
        if (!resultArray[chunkIndex]) {
          resultArray[chunkIndex] = [];
        }
        resultArray[chunkIndex].push(currentItems[i]);
      }
      return resultArray;
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: common_vendor.f(rankTitleData.value, (rankTitle, index, i0) => {
          return {
            a: common_vendor.t(rankTitle.name),
            b: activeRankIndex.value === index ? 1 : "",
            c: index,
            d: common_vendor.o(($event) => handleRankSwitch(index), index)
          };
        }),
        d: common_vendor.f(currentPagedBooks.value, (page, pIndex, i0) => {
          return {
            a: common_vendor.f(page, (book, bIndex, i1) => {
              return {
                a: `${common_vendor.unref(utils_config.baseURL)}${book.image}`,
                b: common_vendor.t(book.rank),
                c: book.rank !== void 0 && [1, 2, 3].includes(book.rank) ? 1 : "",
                d: common_vendor.t(book.name),
                e: common_vendor.t(book.hot),
                f: common_vendor.t(book.wordCount),
                g: `/pages/book/index?bookId=${book.id}`,
                h: bIndex
              };
            }),
            b: pIndex
          };
        }),
        e: common_vendor.sr(bookRecommendRef, "f0854051-1", {
          "k": "bookRecommendRef"
        }),
        f: common_vendor.p({
          sourceType: "推荐"
        }),
        g: common_vendor.o(
          //@ts-ignore
          (...args) => common_vendor.unref(onScrollToLower) && common_vendor.unref(onScrollToLower)(...args)
        )
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f0854051"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/bookstore/components/RecommendContent.js.map
