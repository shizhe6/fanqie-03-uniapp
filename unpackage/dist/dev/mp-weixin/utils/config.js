"use strict";
const baseURL = "http://127.0.0.1:9999";
const FORM_CONTENT_TYPE = "application/x-www-form-urlencoded";
const SECRET_KEY = "thanks,pig4cloud";
const queryStatusOptions = [
  { name: "不限", id: 999 },
  { name: "完结", id: 1 },
  { name: "半年内完结", id: 2 },
  { name: "连载中", id: 3 },
  { name: "3日内更新", id: 4 },
  { name: "7日内更新", id: 5 },
  { name: "1月内更新", id: 6 }
];
const queryWordCountOptions = [
  { name: "不限", id: 999 },
  { name: "10万字以内", id: 1 },
  { name: "30万字以内", id: 2 },
  { name: "50万字以内", id: 3 },
  { name: "100万字以上", id: 4 },
  { name: "200万字以上", id: 5 },
  { name: "300万字以上", id: 6 },
  { name: "500万字以上", id: 7 }
];
const queryTypeOptions = [
  { name: "综合", id: 999 },
  { name: "新书", id: 1 },
  { name: "高分", id: 2 },
  { name: "字数", id: 3 }
];
exports.FORM_CONTENT_TYPE = FORM_CONTENT_TYPE;
exports.SECRET_KEY = SECRET_KEY;
exports.baseURL = baseURL;
exports.queryStatusOptions = queryStatusOptions;
exports.queryTypeOptions = queryTypeOptions;
exports.queryWordCountOptions = queryWordCountOptions;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/config.js.map
