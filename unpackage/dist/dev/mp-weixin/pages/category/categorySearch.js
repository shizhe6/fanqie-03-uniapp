"use strict";
const common_vendor = require("../../common/vendor.js");
const composables_index = require("../../composables/index.js");
const services_category = require("../../services/category.js");
const utils_config = require("../../utils/config.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_badge2 = common_vendor.resolveComponent("uni-badge");
  const _easycom_ZfBooks2 = common_vendor.resolveComponent("ZfBooks");
  (_easycom_uni_load_more2 + _easycom_uni_easyinput2 + _easycom_uni_badge2 + _easycom_ZfBooks2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_badge = () => "../../uni_modules/uni-badge/components/uni-badge/uni-badge.js";
const _easycom_ZfBooks = () => "../../components/ZfBooks.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_easyinput + _easycom_uni_badge + _easycom_ZfBooks)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "categorySearch",
  props: {
    parentId: {},
    threeCategoryId: {}
  },
  setup(__props) {
    const searchKeyword = common_vendor.ref("");
    const queryTagData = common_vendor.ref([]);
    const queryWordCountData = common_vendor.ref([]);
    const queryStatusData = common_vendor.ref([]);
    const queryTypeData = common_vendor.ref([]);
    const selectedTueryTag = common_vendor.ref([]);
    const selectedQueryWordCount = common_vendor.ref();
    const selectedQueryStatus = common_vendor.ref();
    const selectedQueryType = common_vendor.ref();
    const queryParams = common_vendor.ref({
      name: searchKeyword.value,
      tagList: selectedTueryTag.value.map((item) => item.id),
      wordCount: selectedQueryWordCount.value ? selectedQueryWordCount.value.id : 0,
      status: selectedQueryStatus.value ? selectedQueryStatus.value.id : 0,
      type: selectedQueryType.value ? selectedQueryType.value.id : 0
    });
    const { booksRef, onScrollToLower: handleScrollToLower, restartHandleScrollToLower } = composables_index.useBooks();
    const props = __props;
    const isLoading = common_vendor.ref(true);
    const isLoadingStatus = common_vendor.ref("loading");
    const scrollTop = common_vendor.ref(0);
    const isTagsPopupVisible = common_vendor.ref(false);
    common_vendor.onMounted(() => {
      initQueryTagData();
      initQueryWordCountData();
      initQueryStatusData();
      initQueryTypeData();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 500);
    });
    const scrollToTop = () => {
      scrollTop.value = 0;
    };
    const handleScroll = (e) => {
      scrollTop.value = e.detail.scrollTop;
    };
    const handleSearch = () => {
      queryParams.value.name = searchKeyword.value;
      handleScrollToLower();
    };
    const handleClearSearch = () => {
      searchKeyword.value = "";
    };
    const initQueryTagData = () => {
      services_category.listThreeCategoryAPI(props.parentId).then((res) => {
        queryTagData.value = res.data;
        const threeCategory = queryTagData.value.find((item) => item.id === props.threeCategoryId);
        handleTagSelect(threeCategory);
      });
    };
    const initQueryWordCountData = () => {
      queryWordCountData.value = utils_config.queryWordCountOptions;
      selectedQueryWordCount.value = queryWordCountData.value[0];
      queryParams.value.wordCount = selectedQueryWordCount.value.id;
    };
    const initQueryStatusData = () => {
      queryStatusData.value = utils_config.queryStatusOptions;
      selectedQueryStatus.value = utils_config.queryStatusOptions[0];
      queryParams.value.status = selectedQueryStatus.value.id;
    };
    const initQueryTypeData = () => {
      queryTypeData.value = utils_config.queryTypeOptions;
      selectedQueryType.value = queryTypeData.value[0];
      queryParams.value.type = selectedQueryType.value.id;
    };
    const handleWordCountSelect = (query) => {
      selectedQueryWordCount.value = query;
      queryParams.value.wordCount = query.id;
      restartHandleScrollToLower();
    };
    const handleStatusSelect = (query) => {
      selectedQueryStatus.value = query;
      queryParams.value.status = query.id;
      restartHandleScrollToLower();
    };
    const handleTypeSelect = (query) => {
      selectedQueryType.value = query;
      queryParams.value.type = query.id;
      restartHandleScrollToLower();
    };
    const handleTagSelect = (tag) => {
      if (selectedTueryTag.value.some((item) => item.id === tag.id)) {
        selectedTueryTag.value = selectedTueryTag.value.filter(
          (item) => item.id !== tag.id
        );
      } else {
        if (selectedTueryTag.value.length >= 3) {
          common_vendor.index.showToast({
            title: "最多可选3个标签",
            icon: "none"
          });
        } else {
          selectedTueryTag.value.push(tag);
        }
      }
      queryParams.value.tagList = selectedTueryTag.value.map(
        (item) => item.id
      );
      restartHandleScrollToLower();
    };
    const toggleTagsPopup = () => {
      isTagsPopupVisible.value = !isTagsPopupVisible.value;
    };
    const selectedTagsBadgeText = common_vendor.computed(() => {
      return selectedTueryTag.value.length > 0 ? selectedTueryTag.value.length : ">";
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : common_vendor.e({
        c: common_vendor.o(handleClearSearch),
        d: common_vendor.o(handleSearch),
        e: common_vendor.o(($event) => searchKeyword.value = $event),
        f: common_vendor.p({
          prefixIcon: "search",
          focus: true,
          placeholder: "请输入搜索关键词",
          modelValue: searchKeyword.value
        }),
        g: common_vendor.f(queryTagData.value, (tagItem, index, i0) => {
          return {
            a: common_vendor.t(tagItem.name),
            b: index,
            c: common_vendor.o(($event) => handleTagSelect(tagItem), index),
            d: selectedTueryTag.value.some((item) => item.id === tagItem.id) ? 1 : ""
          };
        }),
        h: common_vendor.p({
          text: selectedTagsBadgeText.value
        }),
        i: common_vendor.o(toggleTagsPopup),
        j: common_vendor.f(queryWordCountData.value, (wordCountItem, index, i0) => {
          var _a;
          return {
            a: common_vendor.t(wordCountItem.name),
            b: common_vendor.o(($event) => handleWordCountSelect(wordCountItem), index),
            c: index,
            d: wordCountItem.id === ((_a = selectedQueryWordCount.value) == null ? void 0 : _a.id) ? 1 : ""
          };
        }),
        k: common_vendor.f(queryStatusData.value, (statusItem, index, i0) => {
          var _a;
          return {
            a: common_vendor.t(statusItem.name),
            b: common_vendor.o(($event) => handleStatusSelect(statusItem), index),
            c: index,
            d: statusItem.id === ((_a = selectedQueryStatus.value) == null ? void 0 : _a.id) ? 1 : ""
          };
        }),
        l: common_vendor.f(queryTypeData.value, (typeItem, index, i0) => {
          var _a;
          return {
            a: common_vendor.t(typeItem.name),
            b: common_vendor.o(($event) => handleTypeSelect(typeItem), index),
            c: index,
            d: typeItem.id === ((_a = selectedQueryType.value) == null ? void 0 : _a.id) ? 1 : ""
          };
        }),
        m: common_vendor.sr(booksRef, "ea5bdba6-3", {
          "k": "booksRef"
        }),
        n: common_vendor.p({
          queryParams: queryParams.value
        }),
        o: common_vendor.o(scrollToTop),
        p: isTagsPopupVisible.value
      }, isTagsPopupVisible.value ? {
        q: common_vendor.f(queryTagData.value, (tagItem, index, i0) => {
          return {
            a: common_vendor.t(tagItem.name),
            b: index,
            c: common_vendor.o(($event) => handleTagSelect(tagItem), index),
            d: selectedTueryTag.value.some((item) => item.id === tagItem.id) ? 1 : ""
          };
        })
      } : {}, {
        r: scrollTop.value,
        s: common_vendor.o(
          //@ts-ignore
          (...args) => common_vendor.unref(handleScrollToLower) && common_vendor.unref(handleScrollToLower)(...args)
        ),
        t: common_vendor.o(handleScroll)
      }));
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/category/categorySearch.js.map
