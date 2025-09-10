"use strict";
const common_vendor = require("../common/vendor.js");
const services_bookstore = require("../services/bookstore.js");
const services_global = require("../services/global.js");
const utils_config = require("../utils/config.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "ZfCommonBookRecommend",
  props: {
    sourceType: {}
  },
  setup(__props, { expose: __expose }) {
    const recommendBookData = common_vendor.ref([]);
    common_vendor.onMounted(() => {
      queryParams.value.sourceType = query.sourceType;
      pageQueryRecommendListData();
    });
    const finish = common_vendor.ref(false);
    const isLoading = common_vendor.ref(true);
    const pageParams = {
      current: 1,
      size: 8
    };
    const queryParams = common_vendor.ref({
      sourceType: ""
    });
    const pageQueryRecommendListData = async () => {
      await services_global.commonPageQueryData(
        services_bookstore.pageRecommendsAPI,
        recommendBookData,
        finish,
        isLoading,
        pageParams,
        queryParams
      );
      recommendBookData.value.forEach((item, index) => {
        item.description = item.description.slice(0, 20) + "...";
      });
    };
    const handleScrollToLower = () => {
      pageQueryRecommendListData();
    };
    __expose({
      handleScrollToLower
    });
    const query = __props;
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(recommendBookData.value, (recommendBook, idx, i0) => {
          return {
            a: `${common_vendor.unref(utils_config.baseURL)}${recommendBook.image}`,
            b: common_vendor.t(recommendBook.name),
            c: common_vendor.t(recommendBook.description),
            d: idx,
            e: `/pages/book/index?bookId=${recommendBook.id}`
          };
        })
      };
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-42a5ca8f"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/ZfCommonBookRecommend.js.map
