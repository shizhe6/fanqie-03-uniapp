"use strict";
const common_vendor = require("../../../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const tabs = ["看过的人", "推荐", "关注", "粉丝"];
    const activeTab = common_vendor.ref(0);
    const userData = {
      0: [
        // 看过的人
        {
          id: 1,
          avatar: "https://randomuser.me/api/portraits/men/1.jpg",
          name: "张三",
          description: "前端开发工程师",
          isFollowed: false
        },
        {
          id: 2,
          avatar: "https://randomuser.me/api/portraits/women/2.jpg",
          name: "李四",
          description: "UI设计师",
          isFollowed: true
        }
      ],
      1: [
        // 推荐
        {
          id: 3,
          avatar: "https://randomuser.me/api/portraits/men/3.jpg",
          name: "王五",
          description: "后端开发工程师",
          isFollowed: false
        },
        {
          id: 4,
          avatar: "https://randomuser.me/api/portraits/women/4.jpg",
          name: "赵六",
          description: "产品经理",
          isFollowed: false
        }
      ],
      2: [
        // 关注
        {
          id: 5,
          avatar: "https://randomuser.me/api/portraits/men/5.jpg",
          name: "钱七",
          description: "测试工程师",
          isFollowed: true
        },
        {
          id: 6,
          avatar: "https://randomuser.me/api/portraits/women/6.jpg",
          name: "孙八",
          description: "运维工程师",
          isFollowed: true
        }
      ],
      3: [
        // 粉丝
        {
          id: 7,
          avatar: "https://randomuser.me/api/portraits/men/7.jpg",
          name: "周九",
          description: "学生",
          isFollowed: false
        },
        {
          id: 8,
          avatar: "https://randomuser.me/api/portraits/women/8.jpg",
          name: "吴十",
          description: "自由职业者",
          isFollowed: false
        }
      ]
    };
    const currentTabData = common_vendor.computed(() => {
      return userData[activeTab.value] || [];
    });
    const handleTabChange = (index) => {
      activeTab.value = index;
    };
    const handleFollowToggle = (user) => {
      user.isFollowed = !user.isFollowed;
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(tabs, (tab, index, i0) => {
          return {
            a: common_vendor.t(tab),
            b: index,
            c: common_vendor.o(($event) => handleTabChange(index), index),
            d: activeTab.value === index ? 1 : ""
          };
        }),
        b: common_vendor.f(currentTabData.value, (user, idx, i0) => {
          return {
            a: user.avatar,
            b: common_vendor.t(user.name),
            c: common_vendor.t(user.description),
            d: common_vendor.t(user.isFollowed ? "已关注" : "关注"),
            e: common_vendor.o(($event) => handleFollowToggle(user), idx),
            f: common_vendor.n(user.isFollowed ? "followed-button" : "follow-button"),
            g: idx
          };
        })
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-41ee898c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/info/index.js.map
