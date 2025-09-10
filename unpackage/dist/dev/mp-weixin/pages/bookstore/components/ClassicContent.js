"use strict";
const common_vendor = require("../../../common/vendor.js");
const composables_index = require("../../../composables/index.js");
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
  __name: "ClassicContent",
  setup(__props) {
    const { bookRecommendRef, onScrollToLower } = composables_index.bookRecommendList();
    const loadData = async () => {
    };
    const isLoading = ref(false);
    const isLoadingStatus = ref("loading");
    common_vendor.onMounted(() => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      loadData();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 1e3);
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(isLoading)
      }, common_vendor.unref(isLoading) ? {
        b: common_vendor.p({
          status: common_vendor.unref(isLoadingStatus)
        })
      } : {
        c: common_vendor.sr(bookRecommendRef, "29fba74b-1", {
          "k": "bookRecommendRef"
        }),
        d: common_vendor.p({
          sourceType: "经典"
        }),
        e: common_vendor.o(
          //@ts-ignore
          (...args) => common_vendor.unref(onScrollToLower) && common_vendor.unref(onScrollToLower)(...args)
        )
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-29fba74b"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/bookstore/components/ClassicContent.js.map
