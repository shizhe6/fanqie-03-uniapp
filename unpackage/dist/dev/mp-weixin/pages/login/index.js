"use strict";
const common_vendor = require("../../common/vendor.js");
const services_login = require("../../services/login.js");
const utils_config = require("../../utils/config.js");
const stores_user = require("../../stores/user.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const showPassword = common_vendor.ref(false);
    const changePassword = () => {
      showPassword.value = !showPassword.value;
    };
    const getIcon = () => {
      return showPassword.value ? "eye" : "eye-slash";
    };
    const isLogin = common_vendor.ref(true);
    const form = common_vendor.ref({
      phone: "18156548135",
      username: "zhangfei",
      password: "123456",
      confirmPassword: "123456",
      agreePrivacy: true
    });
    const switchLoginType = () => {
      isLogin.value = !isLogin.value;
      form.value = {
        phone: form.value.phone,
        username: form.value.username,
        password: form.value.password,
        confirmPassword: form.value.confirmPassword,
        agreePrivacy: form.value.agreePrivacy
      };
    };
    const handlePrivacyChange = (e) => {
      form.value.agreePrivacy = e.detail.value.length > 0;
    };
    const showPrivacyPolicy = () => {
      common_vendor.index.showModal({
        title: "隐私政策",
        content: "这里是隐私政策内容...",
        showCancel: false
      });
    };
    const submit = async () => {
      if (isLogin.value) {
        await login();
      } else {
        await register();
      }
    };
    const login = async () => {
      common_vendor.index.__f__("log", "at pages/login/index.vue:153", "login");
      clearToken();
      if (!form.value.agreePrivacy) {
        common_vendor.index.showToast({
          title: "请同意隐私政策",
          icon: "none"
        });
        return;
      }
      const encPassword = encryptPassword(form.value.password);
      const loginParams = {
        username: form.value.username,
        password: encPassword,
        grant_type: "password",
        scope: "server"
      };
      await stores_user.getToken(loginParams);
      await stores_user.getUserInfos();
      common_vendor.index.showToast({
        title: isLogin.value ? "登录成功" : "注册成功",
        icon: "success"
      });
      common_vendor.index.switchTab({
        url: "/pages/bookstore/index"
      });
    };
    const register = () => {
      common_vendor.index.__f__("log", "at pages/login/index.vue:201", "register");
      const registerParams = {
        username: form.value.username,
        password: form.value.password,
        phone: form.value.phone
      };
      stores_user.registerUser(registerParams);
      common_vendor.index.showToast({
        title: "注册成功",
        icon: "success"
      });
      switchLoginType();
    };
    const clearToken = async () => {
      stores_user.clearUser();
      await services_login.logoutAPI();
    };
    const encryptPassword = (password) => {
      const CRYPTO_KEY = common_vendor.CryptoJS.enc.Utf8.parse(utils_config.SECRET_KEY);
      const encrypted = common_vendor.CryptoJS.AES.encrypt(password, CRYPTO_KEY, {
        iv: CRYPTO_KEY,
        mode: common_vendor.CryptoJS.mode.CFB,
        padding: common_vendor.CryptoJS.pad.NoPadding
      });
      return encrypted.toString();
    };
    const goToForgetPwd = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/forget-password"
      });
    };
    common_vendor.onLoad(async () => {
      await login();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(isLogin.value ? "欢迎登录" : "账号注册"),
        b: isLogin.value
      }, isLogin.value ? {
        c: form.value.username,
        d: common_vendor.o(($event) => form.value.username = $event.detail.value)
      } : {}, {
        e: isLogin.value
      }, isLogin.value ? {
        f: showPassword.value,
        g: form.value.password,
        h: common_vendor.o(($event) => form.value.password = $event.detail.value),
        i: common_vendor.p({
          type: getIcon(),
          size: "30"
        }),
        j: common_vendor.o(changePassword)
      } : {}, {
        k: !isLogin.value
      }, !isLogin.value ? {
        l: form.value.phone,
        m: common_vendor.o(($event) => form.value.phone = $event.detail.value)
      } : {}, {
        n: !isLogin.value
      }, !isLogin.value ? {
        o: form.value.username,
        p: common_vendor.o(($event) => form.value.username = $event.detail.value)
      } : {}, {
        q: !isLogin.value
      }, !isLogin.value ? {
        r: showPassword.value,
        s: form.value.password,
        t: common_vendor.o(($event) => form.value.password = $event.detail.value),
        v: common_vendor.p({
          type: getIcon(),
          size: "30"
        }),
        w: common_vendor.o(changePassword)
      } : {}, {
        x: !isLogin.value
      }, !isLogin.value ? {
        y: showPassword.value,
        z: form.value.confirmPassword,
        A: common_vendor.o(($event) => form.value.confirmPassword = $event.detail.value),
        B: common_vendor.p({
          type: getIcon(),
          size: "30"
        }),
        C: common_vendor.o(changePassword)
      } : {}, {
        D: form.value.agreePrivacy,
        E: common_vendor.o(handlePrivacyChange),
        F: common_vendor.o(showPrivacyPolicy),
        G: common_vendor.t(isLogin.value ? "登 录" : "注 册"),
        H: common_vendor.o(submit),
        I: isLogin.value
      }, isLogin.value ? {
        J: common_vendor.o(goToForgetPwd)
      } : {}, {
        K: common_vendor.t(isLogin.value ? "没有账号？去注册" : "已有账号？去登录"),
        L: common_vendor.o(switchLoginType)
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d08ef7d4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/index.js.map
