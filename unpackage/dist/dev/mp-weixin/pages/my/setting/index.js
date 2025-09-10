"use strict";
const common_vendor = require("../../../common/vendor.js");
const stores_user = require("../../../stores/user.js");
const services_login = require("../../../services/login.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const cacheSize = common_vendor.ref("0MB");
    const getCacheSize = async () => {
    };
    const handleClearCache = () => {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要清除缓存吗？",
        success: (res) => {
          if (res.confirm) {
            try {
              getCacheSize();
              common_vendor.index.showToast({
                title: "缓存清除成功",
                icon: "success"
              });
            } catch (error) {
              common_vendor.index.__f__("error", "at pages/my/setting/index.vue:82", "清除缓存失败:", error);
              common_vendor.index.showToast({
                title: "清除缓存失败",
                icon: "error"
              });
            }
          }
        }
      });
    };
    const handleLogout = () => {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: (res) => {
          if (res.confirm) {
            clearLoginStatus();
            common_vendor.index.reLaunch({
              url: "/pages/login/index"
            });
          }
        }
      });
    };
    const clearLoginStatus = () => {
      services_login.logoutAPI().then(() => {
        stores_user.clearUser();
        common_vendor.index.showToast({
          title: "退出登录成功",
          icon: "success"
        });
      }).catch((error) => {
        common_vendor.index.__f__("error", "at pages/my/setting/index.vue:131", "退出登录失败:", error);
        stores_user.clearUser();
        common_vendor.index.showToast({
          title: "退出登录失败，请重新登录",
          icon: "error"
        });
      });
    };
    const navigateToAbout = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/about/index"
      });
    };
    const contactCustomerService = () => {
      common_vendor.index.showToast({
        title: "联系客服功能待实现",
        icon: "none"
      });
    };
    const navigateToThirdPartyInfo = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/third-party-info/index"
      });
    };
    common_vendor.onMounted(() => {
      getCacheSize();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(cacheSize.value),
        b: common_vendor.o(handleClearCache),
        c: common_vendor.o(handleLogout),
        d: common_vendor.o(navigateToAbout),
        e: common_vendor.o(contactCustomerService),
        f: common_vendor.o(navigateToThirdPartyInfo)
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f4e883f8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/setting/index.js.map
