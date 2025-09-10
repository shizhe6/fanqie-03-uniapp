"use strict";
const common_vendor = require("../../common/vendor.js");
const services_bookshelf = require("../../services/bookshelf.js");
const utils_config = require("../../utils/config.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  _easycom_uni_load_more2();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
if (!Math) {
  _easycom_uni_load_more();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    common_vendor.ref(["全部", "阅读", "听书"]);
    const selectedTypeIndex = common_vendor.ref(0);
    const bookList = common_vendor.ref([]);
    const isGrid = common_vendor.ref(true);
    const handleToggleView = () => {
      isGrid.value = !isGrid.value;
    };
    common_vendor.onShow(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      selectedTypeIndex.value = 0;
      await queryBookShelfData();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    const queryBookShelfData = async () => {
      bookList.value = (await services_bookshelf.listBookShelfAPI()).data;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : common_vendor.e({
        c: common_vendor.t(isGrid.value ? "列表" : "宫格"),
        d: common_vendor.o(handleToggleView),
        e: !isGrid.value
      }, !isGrid.value ? {
        f: common_vendor.f(bookList.value, (book, k0, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${book.image}`,
            b: common_vendor.t(book.name),
            c: common_vendor.t(book.totalChapters),
            d: book.id,
            e: `/pages/book/index?bookId=${book.id}`
          };
        })
      } : {
        g: common_vendor.f(bookList.value, (book, k0, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${book.image}`,
            b: common_vendor.t(book.name),
            c: common_vendor.t(book.author),
            d: common_vendor.t(book.unreadChapter),
            e: common_vendor.t(book.latestChapter),
            f: book.id,
            g: `/pages/book/index?bookId=${book.id}`
          };
        })
      }));
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bookshelf/index.js.map
