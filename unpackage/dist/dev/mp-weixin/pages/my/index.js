"use strict";
const common_vendor = require("../../common/vendor.js");
const composables_index = require("../../composables/index.js");
const stores_user = require("../../stores/user.js");
const services_user = require("../../services/user.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_ZfCommonBookRecommend2 = common_vendor.resolveComponent("ZfCommonBookRecommend");
  (_easycom_uni_load_more2 + _easycom_uni_icons2 + _easycom_ZfCommonBookRecommend2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_ZfCommonBookRecommend = () => "../../components/ZfCommonBookRecommend.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_icons + _easycom_ZfCommonBookRecommend)();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    const userStats = common_vendor.ref([
      { name: "关注", value: 0 },
      { name: "粉丝", value: 0 },
      { name: "获赞", value: 0 },
      { name: "拯救书荒", value: 0 }
    ]);
    const menuItems = common_vendor.ref([
      { type: "fire", name: "浏览历史", path: "/pages/my/history" },
      { type: "map", name: "阅读偏好", path: "/pages/my/preference" },
      { type: "videocam", name: "赞过的视频", path: "/pages/my/liked" },
      { type: "info", name: "反馈与赞助", path: "/pages/my/feedback" },
      { type: "mail-open", name: "我的预约", path: "/pages/my/reservation" },
      { type: "gear", name: "设置", path: "/pages/my/setting/index" }
    ]);
    const fetchUserStats = async () => {
      const res = await services_user.getUserStatsAPI();
      userStats.value = [
        { name: "关注", value: res.data.followCount },
        { name: "粉丝", value: res.data.fansCount },
        { name: "获赞", value: res.data.likeCount },
        { name: "拯救书荒", value: res.data.recommendCount || 0 }
      ];
    };
    const navigateTo = (path) => {
      common_vendor.index.navigateTo({
        url: path
      });
    };
    const navigateToUserInfo = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/info/index"
      });
    };
    common_vendor.onLoad(async () => {
      isLoadingStatus.value = "loading";
      isLoading.value = true;
      await fetchUserStats();
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 1e3);
    });
    common_vendor.index.getSystemInfoSync();
    const { bookRecommendRef, onScrollToLower } = composables_index.bookRecommendList();
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: _ctx.userpic,
        d: common_vendor.t(common_vendor.unref(stores_user.userInfo).userName),
        e: common_vendor.f(userStats.value, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: common_vendor.t(item.value),
            c: item.name
          };
        }),
        f: common_vendor.p({
          type: "right",
          size: "30"
        }),
        g: common_vendor.o(($event) => navigateToUserInfo()),
        h: common_vendor.f(menuItems.value, (item, k0, i0) => {
          return {
            a: "b636582e-2-" + i0,
            b: common_vendor.p({
              type: item.type,
              size: "30"
            }),
            c: common_vendor.t(item.name),
            d: common_vendor.o(($event) => navigateTo(item.path), item.name),
            e: item.name
          };
        }),
        i: common_vendor.sr(bookRecommendRef, "b636582e-3", {
          "k": "bookRecommendRef"
        }),
        j: common_vendor.p({
          sourceType: "推荐"
        }),
        k: common_vendor.o(
          //@ts-ignore
          (...args) => common_vendor.unref(onScrollToLower) && common_vendor.unref(onScrollToLower)(...args)
        )
      });
    };
  }
});
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/index.js.map
