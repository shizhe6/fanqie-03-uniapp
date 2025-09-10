"use strict";
const common_vendor = require("../common/vendor.js");
const services_global = require("../services/global.js");
const services_search = require("../services/search.js");
const utils_config = require("../utils/config.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "ZfBooks",
  props: {
    queryParams: {}
  },
  setup(__props, { expose: __expose }) {
    const bookData = common_vendor.ref([]);
    common_vendor.onLoad(() => {
      pageQueryBookByCategoryData();
    });
    const finish = common_vendor.ref(false);
    const isLoading = common_vendor.ref(true);
    const pageParams = {
      current: 1,
      size: 8
    };
    const pageQueryBookByCategoryData = async () => {
      common_vendor.index.__f__("log", "at components/ZfBooks.vue:70", "分页加载数据", query.queryParams);
      await services_global.commonPageQueryData(
        services_search.pageBooksByCategoryAPI,
        bookData,
        finish,
        isLoading,
        pageParams,
        common_vendor.ref(query.queryParams)
      );
      bookData.value.forEach((book) => {
        book.description = book.description.length > 25 ? book.description.slice(0, 25) + "..." : book.description;
        book.name = book.name.length > 15 ? book.name.slice(0, 14) + "..." : book.name;
      });
    };
    const handleScrollToLower = () => {
      pageQueryBookByCategoryData();
    };
    const restartHandleScrollToLower = () => {
      finish.value = false;
      pageParams.current = 1;
      pageQueryBookByCategoryData();
    };
    __expose({
      handleScrollToLower,
      restartHandleScrollToLower
    });
    const query = __props;
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(bookData.value, (book, index, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${book.image}`,
            b: common_vendor.t(book.name),
            c: common_vendor.t(book.score),
            d: common_vendor.t(book.description),
            e: common_vendor.t(book.tagOne),
            f: `/pages/book/index?bookId=${book.id}`,
            g: index
          };
        })
      };
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b064aee7"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/ZfBooks.js.map
