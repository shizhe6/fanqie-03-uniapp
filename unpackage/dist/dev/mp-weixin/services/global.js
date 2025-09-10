"use strict";
const common_vendor = require("../common/vendor.js");
const commonPageQueryData = async (api, dataRef, finishRef, isLoadingRef, pageParams, queryParams) => {
  if (finishRef.value) {
    return common_vendor.index.showToast({ icon: "none", title: "没有更多数据~" });
  }
  isLoadingRef.value = true;
  const response = await api(queryParams.value, pageParams);
  dataRef.value.push(...response.data.records);
  isLoadingRef.value = false;
  if (pageParams.current < response.data.pages) {
    pageParams.current++;
  } else {
    finishRef.value = true;
  }
};
exports.commonPageQueryData = commonPageQueryData;
//# sourceMappingURL=../../.sourcemap/mp-weixin/services/global.js.map
