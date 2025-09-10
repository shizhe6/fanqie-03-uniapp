"use strict";
const common_vendor = require("../../common/vendor.js");
const services_global = require("../../services/global.js");
const services_rank = require("../../services/rank.js");
const utils_config = require("../../utils/config.js");
if (!Array) {
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_list_item + _easycom_uni_list)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const activePrimaryTab = common_vendor.ref(0);
    const activeSecondaryTab = common_vendor.ref(0);
    const primaryListData = common_vendor.ref([]);
    const secondaryListData = common_vendor.ref([]);
    const bookListData = common_vendor.ref([]);
    const isLoadingQueryBook = common_vendor.ref(false);
    const scrollTopBook = common_vendor.ref(0);
    const finish = common_vendor.ref(false);
    const isLoading = common_vendor.ref(true);
    const scrollTop = common_vendor.ref(0);
    const pageParams = {
      current: 1,
      size: 8
    };
    const queryParams = common_vendor.ref({
      parentRankId: 0,
      rankId: 0
    });
    common_vendor.onShow(async () => {
      isLoading.value = true;
      await fetchAllRankList();
      setTimeout(() => {
        handlePrimaryTabChange(activePrimaryTab.value);
        isLoading.value = false;
      }, 500);
    });
    const isTopRank = (bookIndex) => {
      return bookIndex === 0 || bookIndex === 1 || bookIndex === 2;
    };
    const fetchAllRankList = async () => {
      services_rank.queryAllRankListAPI().then((res) => {
        primaryListData.value = res.data;
      });
    };
    const handleSwiperChange = (e) => {
      if (e.detail.current === activePrimaryTab.value) {
        return;
      }
      handleTopScroll(e.detail.current);
      handlePrimaryTabChange(e.detail.current);
    };
    const handlePrimaryTabChange = async (index) => {
      isLoadingQueryBook.value = true;
      activePrimaryTab.value = index;
      secondaryListData.value = primaryListData.value[index].children || [];
      activeSecondaryTab.value = 0;
      pageParams.current = 1;
      finish.value = false;
      bookListData.value = [];
      await fetchBookListByRank();
      isLoadingQueryBook.value = false;
    };
    const handleSecondaryTabChange = async (index) => {
      activeSecondaryTab.value = index;
      scrollTopBook.value = 0;
      pageParams.current = 1;
      finish.value = false;
      bookListData.value = [];
      await fetchBookListByRank();
    };
    const handleScrollToLower = async () => {
      if (finish.value || isLoadingQueryBook.value)
        return;
      pageParams.current++;
      await fetchBookListByRank();
    };
    const handleBookItemClick = (bookId) => {
      common_vendor.index.navigateTo({
        url: `/pages/book/index?bookId=${bookId}`
      });
    };
    const fetchBookListByRank = async () => {
      queryParams.value.parentRankId = primaryListData.value[activePrimaryTab.value].id;
      queryParams.value.rankId = secondaryListData.value[activeSecondaryTab.value].id;
      await services_global.commonPageQueryData(
        services_rank.pageBooksByRankAPI,
        bookListData,
        finish,
        isLoading,
        pageParams,
        queryParams
      );
    };
    const handleTopScroll = (current) => {
      if (current > activePrimaryTab.value) {
        if (current > 0) {
          scrollTop.value = (current - 1) * 100;
        }
      } else {
        if (current >= 0) {
          scrollTop.value = Math.max(0, scrollTop.value - 100);
        }
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(primaryListData.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: index,
            c: activePrimaryTab.value === index ? 1 : "",
            d: common_vendor.o(($event) => handlePrimaryTabChange(index), index)
          };
        }),
        b: scrollTop.value,
        c: common_vendor.o(handleTopScroll),
        d: common_vendor.f(primaryListData.value, (tab, index, i0) => {
          return {
            a: common_vendor.f(secondaryListData.value, (subItem, subIndex, i1) => {
              return {
                a: common_vendor.t(subItem.name),
                b: subIndex,
                c: activeSecondaryTab.value === subIndex ? 1 : "",
                d: common_vendor.o(($event) => handleSecondaryTabChange(subIndex), subIndex)
              };
            }),
            b: common_vendor.f(bookListData.value, (book, bookIndex, i1) => {
              var _a;
              return {
                a: common_vendor.t(book.rank),
                b: isTopRank(bookIndex) ? 1 : "",
                c: `${common_vendor.unref(utils_config.baseURL)}${book.image}`,
                d: common_vendor.t(book.name),
                e: common_vendor.t(book.tagOne),
                f: common_vendor.t((_a = common_vendor.unref(utils_config.queryStatusOptions).find((item) => item.id === book.status)) == null ? void 0 : _a.name),
                g: common_vendor.t(book.hot),
                h: bookIndex,
                i: common_vendor.o(($event) => handleBookItemClick(book.id), bookIndex),
                j: "76d61c2e-1-" + i0 + "-" + i1 + "," + ("76d61c2e-0-" + i0)
              };
            }),
            c: "76d61c2e-0-" + i0,
            d: common_vendor.o(handleScrollToLower, index),
            e: index
          };
        }),
        e: common_vendor.p({
          clickable: true
        }),
        f: common_vendor.o(handleSwiperChange),
        g: activePrimaryTab.value
      };
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/rank/index.js.map
