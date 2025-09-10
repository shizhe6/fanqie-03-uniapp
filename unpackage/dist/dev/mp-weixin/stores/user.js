"use strict";
const common_vendor = require("../common/vendor.js");
const services_login = require("../services/login.js");
const userInfo = common_vendor.ref(null);
const initUserInfo = () => {
  const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
  if (storedUserInfo) {
    userInfo.value = JSON.parse(storedUserInfo);
  }
};
const saveUserInfo = () => {
  if (userInfo.value) {
    common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo.value));
  } else {
    common_vendor.index.removeStorageSync("userInfo");
  }
};
const getToken = async (data) => {
  return new Promise((resolve, reject) => {
    services_login.loginAPI(data).then((res) => {
      const updatedUserInfo = {
        access_token: res.data.access_token,
        refresh_token: res.data.refresh_token,
        isLogin: true,
        basicAuth: `Bearer ${res.data.access_token}`,
        avatar: "/admin/sys-file/upms/5c7f4537940744faabe64d17b0be9713.png"
      };
      userInfo.value = updatedUserInfo;
      saveUserInfo();
      resolve(res);
    }).catch((err) => {
      reject(err);
    });
  });
};
const getUserInfos = async () => {
  await services_login.getUserInfoAPI().then((res) => {
    const updatedUserInfo = {
      ...userInfo.value,
      userName: res.data.username,
      phone: res.data.phone,
      avatar: res.data.avatar,
      email: res.data.email,
      isLogin: true
    };
    userInfo.value = updatedUserInfo;
    saveUserInfo();
  });
};
const clearUser = async () => {
  userInfo.value = null;
  saveUserInfo();
};
const registerUser = async (data) => {
  return new Promise((resolve, reject) => {
    services_login.registerAPI(data).then((res) => {
      common_vendor.index.showToast({
        title: "注册成功",
        icon: "success"
      });
    }).catch((err) => {
      reject(err);
    });
  });
};
initUserInfo();
exports.clearUser = clearUser;
exports.getToken = getToken;
exports.getUserInfos = getUserInfos;
exports.registerUser = registerUser;
exports.userInfo = userInfo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/stores/user.js.map
