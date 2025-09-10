"use strict";
const common_vendor = require("../../common/vendor.js");
const services_bookstore = require("../../services/bookstore.js");
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons + RecommendContent + ClassicContent)();
}
const ClassicContent = () => "./components/ClassicContent.js";
const RecommendContent = () => "./components/RecommendContent.js";
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const isRecommendLoaded = common_vendor.ref(false);
    const isClassicLoaded = common_vendor.ref(false);
    const isKnowledgeLoaded = common_vendor.ref(false);
    const isAudiobookLoaded = common_vendor.ref(false);
    const isDramaLoaded = common_vendor.ref(false);
    const isNewArrivalLoaded = common_vendor.ref(false);
    const searchKeyword = common_vendor.ref("");
    const searchKeywordPlaceholder = common_vendor.ref("");
    const searchRecommendData = common_vendor.ref([]);
    const searchRecommendIndex = common_vendor.ref(0);
    const timer = common_vendor.ref(null);
    const tabs = common_vendor.ref(["推荐", "经典", "知识", "听书", "看剧", "最新上架", "虚幻", "虚幻2", "虚幻3", "虚幻4", "虚幻5", "虚幻6", "虚幻7", "虚幻8", "虚幻9", "虚幻10"]);
    const currentTabIndex = common_vendor.ref(0);
    const scrollPosition = common_vendor.ref(0);
    const tabLoadedMap = {
      0: isRecommendLoaded,
      1: isClassicLoaded,
      2: isKnowledgeLoaded,
      3: isAudiobookLoaded,
      4: isDramaLoaded,
      5: isNewArrivalLoaded
    };
    common_vendor.onLoad(() => {
      isLoading.value = true;
      isRecommendLoaded.value = true;
      fetchSearchRecommendations();
      initSearchRecommendTimer();
      isLoading.value = false;
    });
    function fetchSearchRecommendations() {
      searchRecommendData.value = services_bookstore.querySearchRecommendAPI();
    }
    function initSearchRecommendTimer() {
      if (timer.value) {
        clearInterval(timer.value);
      }
      timer.value = setInterval(() => {
        if (searchRecommendData.value.length === 0) {
          return;
        }
        searchKeywordPlaceholder.value = searchRecommendData.value[searchRecommendIndex.value];
        searchKeyword.value = searchRecommendData.value[searchRecommendIndex.value];
        searchRecommendIndex.value = (searchRecommendIndex.value + 1) % searchRecommendData.value.length;
      }, 5e3);
    }
    function resetLoadedStates() {
      for (const key in tabLoadedMap) {
        tabLoadedMap[key].value = false;
      }
    }
    function handleSwiperChange(e) {
      const newIndex = e.detail.current;
      adjustScrollPosition(newIndex);
      currentTabIndex.value = newIndex;
      resetLoadedStates();
      const targetLoaded = tabLoadedMap[currentTabIndex.value];
      if (targetLoaded) {
        targetLoaded.value = true;
      }
    }
    function adjustScrollPosition(newIndex) {
      if (newIndex > 3) {
        scrollPosition.value = (newIndex - 3) * 100;
      } else {
        scrollPosition.value = 0;
      }
    }
    function navigateToSearch() {
      common_vendor.index.navigateTo({
        url: "/pages/search/index"
      });
    }
    function handleTabClick(tabIndex) {
      currentTabIndex.value = tabIndex;
      adjustScrollPosition(tabIndex);
    }
    function navigateToCategory() {
      common_vendor.index.switchTab({
        url: "/pages/category/index"
      });
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(navigateToSearch),
        b: common_vendor.o(($event) => searchKeyword.value = $event),
        c: common_vendor.p({
          clearButton: "none",
          cancelButton: "none",
          placeholder: searchKeywordPlaceholder.value,
          modelValue: searchKeyword.value
        }),
        d: common_vendor.p({
          type: "bars",
          size: "30"
        }),
        e: common_vendor.o(navigateToCategory),
        f: common_vendor.f(tabs.value, (tab, tabIndex, i0) => {
          return {
            a: common_vendor.t(tab),
            b: tabIndex,
            c: common_vendor.n(currentTabIndex.value === tabIndex ? "active" : ""),
            d: common_vendor.o(($event) => handleTabClick(tabIndex), tabIndex)
          };
        }),
        g: scrollPosition.value,
        h: common_vendor.f(tabs.value, (tab, childIndex, i0) => {
          return common_vendor.e({
            a: isRecommendLoaded.value && childIndex === currentTabIndex.value
          }, isRecommendLoaded.value && childIndex === currentTabIndex.value ? {
            b: "a0a4bf5e-2-" + i0
          } : {}, {
            c: isClassicLoaded.value && childIndex === currentTabIndex.value
          }, isClassicLoaded.value && childIndex === currentTabIndex.value ? {
            d: "a0a4bf5e-3-" + i0
          } : {}, {
            e: childIndex
          });
        }),
        i: currentTabIndex.value,
        j: common_vendor.o(handleSwiperChange)
      };
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bookstore/index.js.map
