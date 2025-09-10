"use strict";
const common_vendor = require("../../common/vendor.js");
const services_author = require("../../services/author.js");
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
  props: {
    authorName: {}
  },
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    const props = __props;
    const isFan = common_vendor.ref(false);
    const authorInfo = common_vendor.ref();
    const tabIndex = common_vendor.ref(0);
    const currentTabIndex = common_vendor.ref(0);
    const listItems = common_vendor.ref([]);
    const checkAuthorFanStatus = async () => {
      var _a;
      if ((_a = authorInfo.value) == null ? void 0 : _a.name) {
        services_author.checkAuthorFanAPI(authorInfo.value.name).then((res) => {
          if (res.data) {
            isFan.value = true;
          }
        });
      }
    };
    const handleTabClick = async (index) => {
      tabIndex.value = index;
      currentTabIndex.value = index;
      if (index === 0) {
        await loadFansList();
      } else if (index === 1) {
        await loadBooksList();
      } else if (index === 2) {
        await loadLikesList();
      }
    };
    const loadFansList = async () => {
      const res = await services_author.listAuthorFansAPI(props.authorName);
      listItems.value = res.data.map((item) => ({
        id: item.id,
        image: item.userAvatar || "",
        name: item.userName || "",
        description: ""
      }));
    };
    const loadBooksList = async () => {
      const res = await services_author.getAuthorBooksAPI(props.authorName);
      if (res.data) {
        listItems.value = res.data.map((item) => ({
          id: item.id,
          image: item.image || "",
          name: item.name || "",
          description: item.description || ""
        }));
      }
    };
    const loadLikesList = async () => {
      listItems.value = [];
    };
    const handleFanAuthorData = async () => {
      var _a;
      if ((_a = authorInfo.value) == null ? void 0 : _a.name) {
        services_author.addAuthorFanAPI(authorInfo.value.name).then((res) => {
          checkAuthorFanStatus();
        });
      }
    };
    const getAuthorInfo = async () => {
      services_author.getAuthorInfoAPI(props.authorName).then((res) => {
        authorInfo.value = res.data;
      });
    };
    common_vendor.onLoad(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      await getAuthorInfo();
      await checkAuthorFanStatus();
      await handleTabClick(0);
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e;
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: `${common_vendor.unref(utils_config.baseURL)}${(_a = authorInfo.value) == null ? void 0 : _a.avatar}`,
        d: common_vendor.t((_b = authorInfo.value) == null ? void 0 : _b.name),
        e: common_vendor.t(isFan.value ? "已关注" : "关注"),
        f: common_vendor.n(isFan.value ? "followed" : "unfollowed"),
        g: common_vendor.o(handleFanAuthorData),
        h: common_vendor.t((_c = authorInfo.value) == null ? void 0 : _c.fansCount),
        i: common_vendor.t((_d = authorInfo.value) == null ? void 0 : _d.likeCount),
        j: common_vendor.t((_e = authorInfo.value) == null ? void 0 : _e.bookCount),
        k: tabIndex.value === 0 ? 1 : "",
        l: common_vendor.o(($event) => handleTabClick(0)),
        m: tabIndex.value === 1 ? 1 : "",
        n: common_vendor.o(($event) => handleTabClick(1)),
        o: tabIndex.value === 2 ? 1 : "",
        p: common_vendor.o(($event) => handleTabClick(2)),
        q: common_vendor.f(3, (tab, childIndex, i0) => {
          return {
            a: common_vendor.f(listItems.value, (item, index, i1) => {
              return {
                a: `${common_vendor.unref(utils_config.baseURL)}${item.image}`,
                b: common_vendor.t(item.name),
                c: common_vendor.t(item.description),
                d: index
              };
            }),
            b: childIndex
          };
        }),
        r: currentTabIndex.value
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-0fa27b52"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/author/index.js.map
