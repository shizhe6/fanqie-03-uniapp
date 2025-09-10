"use strict";
const common_vendor = require("../../common/vendor.js");
const services_global = require("../../services/global.js");
const services_search = require("../../services/search.js");
const utils_config = require("../../utils/config.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  (_easycom_uni_load_more2 + _easycom_uni_easyinput2 + _easycom_uni_icons2 + _easycom_uni_tag2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_easyinput + _easycom_uni_icons + _easycom_uni_tag)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const toggleShowAll = common_vendor.ref(false);
    const searchKeyword = common_vendor.ref("");
    const isLoading = common_vendor.ref(true);
    const isLoadingStatus = common_vendor.ref("loading");
    const finish = common_vendor.ref(false);
    const searchHistory = common_vendor.ref([]);
    const hotSearchData = common_vendor.ref([]);
    const recommendSearchData = common_vendor.ref([]);
    const searchResults = common_vendor.ref([]);
    const showSearchResults = common_vendor.ref(false);
    const showRankings = common_vendor.ref(false);
    const showRecommendSearch = common_vendor.ref(false);
    const pageParams = {
      current: 1,
      size: 8
    };
    const queryParams = common_vendor.ref({
      bookName: ""
    });
    const handleClear = () => {
      searchKeyword.value = "";
      showRankingsPage();
    };
    const handleSearch = () => {
      pageQuerySearchBookData();
      showSearchResultsPage();
    };
    const handleInput = (e) => {
      queryRecommendSearchData();
      showRecommendSearchPage();
    };
    const handleSearchRecommend = (item) => {
      searchKeyword.value = item;
      querySearchBookData();
      showSearchResultsPage();
    };
    const querySearchBookData = async () => {
      services_search.querySearchBookApi(searchKeyword.value).then((res) => {
        searchResults.value = res.data;
      });
    };
    const showRankingsPage = () => {
      showRankings.value = true;
      showSearchResults.value = false;
      showRecommendSearch.value = false;
    };
    const showSearchResultsPage = () => {
      showRankings.value = false;
      showSearchResults.value = true;
      showRecommendSearch.value = false;
    };
    const showRecommendSearchPage = () => {
      showRankings.value = false;
      showSearchResults.value = false;
      showRecommendSearch.value = true;
    };
    const queryRecommendSearchData = () => {
      if (searchKeyword.value.length > 0) {
        services_search.queryRecommendSearchNameAPI(searchKeyword.value).then((res) => {
          recommendSearchData.value = res.data.map((item) => item.name || "");
        });
      }
    };
    const handleSearchHistory = (item) => {
      searchKeyword.value = item.content;
      handleSearch();
    };
    const handleHotSearch = (item) => {
      searchKeyword.value = item.name;
      handleSearch();
    };
    common_vendor.onShow(() => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      initSearchHistory();
      initHotSearchLists();
      showRankingsPage();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    const initSearchHistory = () => {
      services_search.querySearchHistoryAPI().then((res) => {
        searchHistory.value = res.data;
      });
    };
    const initHotSearchLists = () => {
      services_search.queryHotSearchListAPI().then((res) => {
        hotSearchData.value = res.data;
      });
    };
    const pageQuerySearchBookData = async () => {
      queryParams.value.bookName = searchKeyword.value;
      await services_global.commonPageQueryData(
        services_search.pageQueryBookBySearchKeywordAPI,
        searchResults,
        finish,
        isLoading,
        pageParams,
        queryParams
      );
      searchResults.value.forEach((book) => {
        book.description = book.description.length > 25 ? book.description.slice(0, 25) + "..." : book.description;
        book.name = book.name.length > 15 ? book.name.slice(0, 14) + "..." : book.name;
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : common_vendor.e({
        c: common_vendor.o(handleClear),
        d: common_vendor.o(handleInput),
        e: common_vendor.o(handleSearch),
        f: common_vendor.o(($event) => searchKeyword.value = $event),
        g: common_vendor.p({
          prefixIcon: "search",
          placeholder: "请输入搜索关键词",
          modelValue: searchKeyword.value
        }),
        h: showRecommendSearch.value
      }, showRecommendSearch.value ? {
        i: common_vendor.f(recommendSearchData.value, (item, index, i0) => {
          return {
            a: "2dab939d-2-" + i0,
            b: common_vendor.t(item),
            c: common_vendor.o(($event) => handleSearchRecommend(item), index),
            d: index
          };
        }),
        j: common_vendor.p({
          type: "search",
          size: "20"
        })
      } : {}, {
        k: showSearchResults.value
      }, showSearchResults.value ? {
        l: common_vendor.f(searchResults.value, (book, index, i0) => {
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
      } : {}, {
        m: showRankings.value
      }, showRankings.value ? {
        n: common_vendor.t(toggleShowAll.value ? "收起 ˄" : "展开 ˅"),
        o: common_vendor.o(($event) => toggleShowAll.value = !toggleShowAll.value),
        p: common_vendor.f(toggleShowAll.value ? searchHistory.value : searchHistory.value.slice(0, 12), (item, index, i0) => {
          return {
            a: index,
            b: common_vendor.o(($event) => handleSearchHistory(item), index),
            c: "2dab939d-3-" + i0,
            d: common_vendor.p({
              text: item.content,
              inverted: true
            })
          };
        }),
        q: common_vendor.f(hotSearchData.value, (list, index, i0) => {
          return {
            a: common_vendor.t(list.name),
            b: "2dab939d-4-" + i0,
            c: common_vendor.f(list.books, (item, idx, i1) => {
              return {
                a: common_vendor.t(idx + 1),
                b: common_vendor.t(item.name),
                c: common_vendor.t(item.hot),
                d: idx,
                e: common_vendor.o(($event) => handleHotSearch(item), idx)
              };
            }),
            d: index,
            e: common_vendor.n("rank-bg-" + index)
          };
        }),
        r: common_vendor.p({
          type: "right",
          size: "14",
          color: "#999"
        })
      } : {}));
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2dab939d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/search/index.js.map
