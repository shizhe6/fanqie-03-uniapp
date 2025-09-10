"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "forget-password",
  setup(__props) {
    const counting = common_vendor.ref(false);
    const counter = common_vendor.ref(60);
    const form = common_vendor.ref({
      phone: "",
      code: "",
      password: "",
      confirmPassword: ""
    });
    const validatePhone = (phone) => {
      return /^1[3-9]\d{9}$/.test(phone);
    };
    const getVerifyCode = () => {
      if (counting.value)
        return;
      if (!form.value.phone) {
        common_vendor.index.showToast({
          title: "请输入手机号",
          icon: "none"
        });
        return;
      }
      if (!validatePhone(form.value.phone)) {
        common_vendor.index.showToast({
          title: "手机号格式不正确",
          icon: "none"
        });
        return;
      }
      counting.value = true;
      counter.value = 60;
      const timer = setInterval(() => {
        counter.value--;
        if (counter.value <= 0) {
          clearInterval(timer);
          counting.value = false;
        }
      }, 1e3);
      common_vendor.index.showToast({
        title: "验证码已发送",
        icon: "success"
      });
    };
    const handleSubmit = () => {
      if (!form.value.phone || !form.value.code || !form.value.password || !form.value.confirmPassword) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!validatePhone(form.value.phone)) {
        common_vendor.index.showToast({
          title: "手机号格式不正确",
          icon: "none"
        });
        return;
      }
      if (form.value.password !== form.value.confirmPassword) {
        common_vendor.index.showToast({
          title: "两次密码不一致",
          icon: "none"
        });
        return;
      }
      common_vendor.index.showToast({
        title: "密码重置成功",
        icon: "success",
        duration: 2e3,
        success: () => {
          setTimeout(() => {
            goBack();
          }, 2e3);
        }
      });
    };
    const goBack = () => {
      common_vendor.index.navigateBack();
    };
    return (_ctx, _cache) => {
      return {
        a: form.value.phone,
        b: common_vendor.o(($event) => form.value.phone = $event.detail.value),
        c: form.value.code,
        d: common_vendor.o(($event) => form.value.code = $event.detail.value),
        e: common_vendor.t(counting.value ? `${counter.value}s后重试` : "获取验证码"),
        f: counting.value ? 1 : "",
        g: common_vendor.o(getVerifyCode),
        h: form.value.password,
        i: common_vendor.o(($event) => form.value.password = $event.detail.value),
        j: form.value.confirmPassword,
        k: common_vendor.o(($event) => form.value.confirmPassword = $event.detail.value),
        l: common_vendor.o(handleSubmit),
        m: common_vendor.o(goBack)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5c9d747f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/forget-password.js.map
