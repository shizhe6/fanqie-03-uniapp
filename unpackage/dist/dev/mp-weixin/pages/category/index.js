"use strict";
const common_vendor = require("../../common/vendor.js");
const services_category = require("../../services/category.js");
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
    const activePrimaryIdx = common_vendor.ref(0);
    const activeSecondaryIdx = common_vendor.ref(0);
    const primaryCategories = common_vendor.ref([]);
    const secondaryCategories = common_vendor.ref([]);
    const isLoading = common_vendor.ref(false);
    const scrollPosition = common_vendor.ref(0);
    const loadingStatus = common_vendor.ref("more");
    const activeSectionId = common_vendor.ref("");
    common_vendor.onShow(async () => {
      isLoading.value = true;
      loadingStatus.value = "loading";
      await fetchPrimaryCategories();
      await fetchSecondaryAndTertiaryCategories();
      setTimeout(() => {
        isLoading.value = false;
        loadingStatus.value = "more";
      }, 100);
    });
    const fetchPrimaryCategories = async () => {
      const res = await services_category.listOneTwoCategoryAPI();
      primaryCategories.value = res.data;
    };
    const fetchSecondaryAndTertiaryCategories = async () => {
      const categoryId = primaryCategories.value[activePrimaryIdx.value].id;
      activeSecondaryIdx.value = 0;
      const res = await services_category.listTwoThreeCategoryAPI(categoryId);
      secondaryCategories.value = res.data;
    };
    const handleSwiperChange = (e) => {
      activePrimaryIdx.value = e.detail.current;
      fetchSecondaryAndTertiaryCategories();
    };
    const handlePrimaryClick = (idx) => {
      activePrimaryIdx.value = idx;
      fetchSecondaryAndTertiaryCategories();
      scrollToSection(0);
    };
    const scrollToSection = (idx) => {
      activeSectionId.value = "section-" + idx;
      activeSecondaryIdx.value = idx;
    };
    const handleSecondaryClick = (idx) => {
      activeSectionId.value = "section-" + idx;
      activeSecondaryIdx.value = idx;
    };
    const handleTertiaryClick = (tertiaryCategory) => {
      common_vendor.index.navigateTo({
        url: "/pages/category/categorySearch?parentId=" + tertiaryCategory.parentId + "&threeCategoryId=" + tertiaryCategory.id
      });
    };
    const handleScroll = (e) => {
      var _a;
      const scrollTop = e.detail.scrollTop;
      const sectionHeights = common_vendor.ref([0]);
      let latestHeight = 0;
      for (let i = 0; i < secondaryCategories.value.length; i++) {
        const secondaryCategory = secondaryCategories.value[i];
        const tertiaryCount = ((_a = secondaryCategory.children) == null ? void 0 : _a.length) || 0;
        const rowCount = Math.ceil(tertiaryCount / 3);
        const sectionHeight = 50 + rowCount * 50;
        latestHeight += sectionHeight;
        sectionHeights.value.push(latestHeight);
      }
      sectionHeights.value.pop();
      if (scrollTop <= 50) {
        activeSecondaryIdx.value = 0;
        return;
      }
      for (let i = 0; i < sectionHeights.value.length; i++) {
        if (scrollTop >= sectionHeights.value[i]) {
          activeSecondaryIdx.value = i + 1;
          break;
        }
      }
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: loadingStatus.value
        })
      } : {
        c: common_vendor.f(primaryCategories.value, (primaryCategory, idx, i0) => {
          return {
            a: common_vendor.t(primaryCategory.name),
            b: activePrimaryIdx.value === idx ? 1 : "",
            c: idx,
            d: common_vendor.o(($event) => handlePrimaryClick(idx), idx)
          };
        }),
        d: common_vendor.f(primaryCategories.value, (item, idx, i0) => {
          return {
            a: common_vendor.f(secondaryCategories.value, (secondaryCategory, idx2, i1) => {
              return {
                a: common_vendor.t(secondaryCategory.name),
                b: activeSecondaryIdx.value === idx2 ? 1 : "",
                c: secondaryCategory.id,
                d: common_vendor.o(($event) => handleSecondaryClick(idx2), secondaryCategory.id)
              };
            }),
            b: common_vendor.f(secondaryCategories.value, (secondaryCategory, idx2, i1) => {
              return {
                a: common_vendor.t(secondaryCategory.name),
                b: "section-" + idx2,
                c: common_vendor.f(secondaryCategory.children, (tertiaryCategory, subIdx, i2) => {
                  return {
                    a: common_vendor.t(tertiaryCategory.name),
                    b: common_vendor.o(($event) => handleTertiaryClick(tertiaryCategory), subIdx),
                    c: subIdx
                  };
                }),
                d: secondaryCategory.id
              };
            }),
            c: common_vendor.o(handleScroll, idx),
            d: idx
          };
        }),
        e: activeSectionId.value,
        f: scrollPosition.value,
        g: common_vendor.o(handleSwiperChange),
        h: activePrimaryIdx.value
      });
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/category/index.js.map
