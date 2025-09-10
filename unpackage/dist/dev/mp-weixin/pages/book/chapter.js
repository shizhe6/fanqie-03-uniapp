"use strict";
const common_vendor = require("../../common/vendor.js");
const services_book = require("../../services/book.js");
if (!Array) {
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_load_more2 + _easycom_uni_icons2 + _easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_load_more + _easycom_uni_icons + UniPopup + _easycom_uni_list_item + _easycom_uni_list)();
}
const UniPopup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
const SWIPE_THRESHOLD = 50;
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "chapter",
  props: {
    bookId: {}
  },
  setup(__props) {
    const isLoading = common_vendor.ref(false);
    const isLoadingStatus = common_vendor.ref("more");
    const currentTab = common_vendor.ref("directory");
    const chapterItemList = common_vendor.ref([]);
    const bookmMarkItemList = common_vendor.ref([]);
    const paragraphItemList = common_vendor.ref([]);
    const fullChapterText = common_vendor.ref("");
    const currentChapterId = common_vendor.ref(0);
    const currentBookId = common_vendor.ref(0);
    const activeSlideIndex = common_vendor.ref(0);
    const currentChapterIndex = common_vendor.ref(0);
    const isNightMode = common_vendor.ref(false);
    const chapterFontSize = common_vendor.ref(16);
    const backgroundColorList = common_vendor.ref([]);
    const computedBgColor = common_vendor.ref();
    const currentColorIndex = common_vendor.ref(0);
    const lightness = common_vendor.ref(0.5);
    const isKeepLight = common_vendor.ref(false);
    const isVertical = common_vendor.ref(false);
    const fanyeType = common_vendor.ref("上下");
    const footerPopup = common_vendor.ref();
    const directoryPopup = common_vendor.ref();
    const settingPopup = common_vendor.ref();
    const footerPopupVisible = common_vendor.ref(false);
    const directoryPopupVisible = common_vendor.ref(false);
    const settingPopupVisible = common_vendor.ref(false);
    const bookInfo = common_vendor.ref({
      // 书籍信息
      id: 0,
      name: "",
      image: "",
      author: "",
      currentChapterName: "",
      hot: 0,
      wordCount: 0
    });
    const scrollTop = common_vendor.ref(0);
    const touchStartX = common_vendor.ref(0);
    const touchEndX = common_vendor.ref(0);
    const pageChapters = common_vendor.ref([]);
    const props = __props;
    common_vendor.onLoad(async () => {
      isLoading.value = true;
      isLoadingStatus.value = "loading";
      currentBookId.value = props.bookId;
      initBackgroundColorList();
      await fetchBookInfo(currentBookId.value);
      await fetchChapterList(currentBookId.value);
      await fetchReadChapterHistory(currentBookId.value);
      setTimeout(() => {
        isLoading.value = false;
        isLoadingStatus.value = "more";
      }, 100);
    });
    const fetchBookInfo = async (bookId) => {
      await services_book.getBookInfoByIdAPI(bookId).then((res) => {
        bookInfo.value = res.data;
      });
    };
    const fetchChapterList = async (bookId) => {
      await services_book.listChapterItemAPI(bookId).then((res) => {
        chapterItemList.value = res.data;
      });
    };
    const fetchReadChapterHistory = async (bookId) => {
      await services_book.getReadChapterItemAPI(bookId).then((res) => {
        if (res.data != null) {
          currentChapterIndex.value = res.data.chapterIndex;
        } else {
          currentChapterIndex.value = 0;
        }
        currentChapterId.value = chapterItemList.value[currentChapterIndex.value].id;
        loadParagraphData();
      });
    };
    const recordReadChapter = async () => {
      services_book.addReadChapterItemAPI(currentBookId.value, currentChapterIndex.value);
    };
    const loadParagraphData = async () => {
      recordReadChapter();
      services_book.listParagraphItemAPI(currentChapterId.value).then((res) => {
        paragraphItemList.value = res.data;
        assembleChapterText();
        common_vendor.nextTick$1(() => {
          scrollTop.value = 0;
        });
      });
      common_vendor.index.setNavigationBarTitle({ title: chapterItemList.value[currentChapterIndex.value].chapterName });
    };
    const initBackgroundColorList = () => {
      backgroundColorList.value = [
        "#f2f2f2",
        "#f0dbbc",
        "#d8e5cb",
        "#ced7e6",
        "#333"
      ];
      computedBgColor.value = backgroundColorList.value[currentColorIndex.value];
    };
    const assembleChapterText = () => {
      let text = "";
      paragraphItemList.value.forEach((item) => {
        text += item.paragraphContent + "\n\n";
      });
      fullChapterText.value = text;
      pageChapters.value = [];
      for (let i = 0; i < paragraphItemList.value.length; i += 12) {
        pageChapters.value.push(paragraphItemList.value.slice(i, i + 12).map((item) => item.paragraphContent).join("\n\n"));
      }
    };
    const handleSwiperChange = (e) => {
      activeSlideIndex.value = e.detail.current;
    };
    const handleChapterChange = (e) => {
      const index = e.detail.value;
      const item = chapterItemList.value[index];
      navigateToChapterByDirectory(item, index);
    };
    const switchChapter = (direction) => {
      if (direction === "prev") {
        if (currentChapterIndex.value > 0) {
          currentChapterIndex.value--;
        } else {
          common_vendor.index.showToast({
            title: "已经是第一章了",
            icon: "none"
          });
          return;
        }
      } else {
        if (currentChapterIndex.value < chapterItemList.value.length - 1) {
          currentChapterIndex.value++;
        } else {
          common_vendor.index.showToast({
            title: "已经是最后一章了",
            icon: "none"
          });
          return;
        }
      }
      currentChapterId.value = chapterItemList.value[currentChapterIndex.value].id;
      loadParagraphData();
    };
    const navigateToPrevChapter = () => {
      switchChapter("prev");
    };
    const navigateToNextChapter = () => {
      switchChapter("next");
    };
    const navigateToChapterByDirectory = (item, index) => {
      currentChapterIndex.value = index;
      currentChapterId.value = item.id;
      loadParagraphData();
      directoryPopup.value.close();
      directoryPopupVisible.value = false;
    };
    const toggleFooterMenu = () => {
      var _a, _b;
      (_a = settingPopup.value) == null ? void 0 : _a.close();
      settingPopupVisible.value = false;
      (_b = directoryPopup.value) == null ? void 0 : _b.close();
      directoryPopupVisible.value = false;
      if (footerPopupVisible.value) {
        footerPopup.value.close();
        footerPopupVisible.value = false;
      } else {
        footerPopup.value.open();
        footerPopupVisible.value = true;
      }
    };
    const toggleSettingPanel = () => {
      var _a;
      (_a = directoryPopup.value) == null ? void 0 : _a.close();
      directoryPopupVisible.value = false;
      if (settingPopupVisible.value) {
        settingPopup.value.close();
        settingPopupVisible.value = false;
      } else {
        settingPopup.value.open();
        settingPopupVisible.value = true;
      }
    };
    const toggleDirectoryPanel = () => {
      var _a;
      (_a = settingPopup.value) == null ? void 0 : _a.close();
      settingPopupVisible.value = false;
      changeTab("directory");
      if (directoryPopupVisible.value) {
        directoryPopup.value.close();
        directoryPopupVisible.value = false;
      } else {
        directoryPopup.value.open();
        directoryPopupVisible.value = true;
      }
    };
    const changeTab = (tab) => {
      currentTab.value = tab;
      if (tab === "bookmark")
        ;
      else {
        fetchChapterList(currentBookId.value);
      }
    };
    const toggleNightMode = () => {
      isNightMode.value = !isNightMode.value;
      computedBgColor.value = isNightMode.value ? backgroundColorList.value[4] : backgroundColorList.value[0];
    };
    const handleBackgroundColorChange = (color, index) => {
      isNightMode.value = index === 4;
      computedBgColor.value = color;
    };
    const handleLightnessChange = (e) => {
      lightness.value = e.detail.value;
      common_vendor.index.setScreenBrightness({
        value: lightness.value
      });
    };
    const handleScreenLightToggle = (e) => {
      isKeepLight.value = e.detail.value;
      common_vendor.index.setKeepScreenOn({
        keepScreenOn: isKeepLight.value
      });
    };
    const handleFontSizeChange = (e) => {
      chapterFontSize.value = e.detail.value;
      common_vendor.nextTick$1(() => {
        assembleChapterText();
      });
    };
    const togglePagingMode = (type) => {
      fanyeType.value = type;
      if (type === "上下") {
        isVertical.value = true;
      } else if (type === "平移") {
        isVertical.value = false;
      } else {
        isVertical.value = false;
      }
    };
    const handleCornerTouchStart = (e) => {
      touchStartX.value = e.touches[0].clientX;
    };
    const handleRightCornerClick = () => {
      navigateToNextChapter();
      common_vendor.index.showToast({
        title: "点击了右下角区域",
        icon: "none"
      });
    };
    const handleRightCornerTouchEnd = (e) => {
      handleCornerSwipe(e, "right");
    };
    const handleLeftCornerClick = () => {
      navigateToPrevChapter();
      common_vendor.index.showToast({
        title: "点击了左下角区域",
        icon: "none"
      });
    };
    const handleLeftCornerTouchEnd = (e) => {
      handleCornerSwipe(e, "left");
    };
    const handleCornerSwipe = (e, area) => {
      touchEndX.value = e.changedTouches[0].clientX;
      const diffX = touchEndX.value - touchStartX.value;
      if (diffX > SWIPE_THRESHOLD) {
        navigateToPrevChapter();
        common_vendor.index.showToast({
          title: `${area === "left" ? "左下角" : "右下角"}区域右滑切换上一章`,
          icon: "none"
        });
      } else if (diffX < -SWIPE_THRESHOLD) {
        navigateToNextChapter();
        common_vendor.index.showToast({
          title: `${area === "left" ? "左下角" : "右下角"}区域左滑切换下一章`,
          icon: "none"
        });
      }
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isLoading.value
      }, isLoading.value ? {
        b: common_vendor.p({
          status: isLoadingStatus.value
        })
      } : {
        c: common_vendor.f(pageChapters.value, (pageChapter, index, i0) => {
          return common_vendor.e({
            a: pageChapter,
            b: index === 0
          }, index === 0 ? {
            c: common_vendor.o(handleLeftCornerClick, index),
            d: common_vendor.o(handleCornerTouchStart, index),
            e: common_vendor.o(handleLeftCornerTouchEnd, index)
          } : {}, {
            f: index === pageChapters.value.length - 1
          }, index === pageChapters.value.length - 1 ? {
            g: common_vendor.o(handleRightCornerClick, index),
            h: common_vendor.o(handleCornerTouchStart, index),
            i: common_vendor.o(handleRightCornerTouchEnd, index)
          } : {}, {
            j: index
          });
        }),
        d: chapterFontSize.value + "px",
        e: isVertical.value,
        f: common_vendor.o(handleSwiperChange),
        g: activeSlideIndex.value,
        h: isNightMode.value ? 1 : "",
        i: computedBgColor.value,
        j: common_vendor.o(toggleFooterMenu)
      }, {
        k: common_vendor.o(navigateToPrevChapter),
        l: currentChapterIndex.value + 1,
        m: chapterItemList.value.length - 1,
        n: common_vendor.o(handleChapterChange),
        o: common_vendor.o(navigateToNextChapter),
        p: common_vendor.p({
          type: "wallet",
          size: "30"
        }),
        q: common_vendor.o(toggleDirectoryPanel),
        r: isNightMode.value
      }, isNightMode.value ? {
        s: common_vendor.p({
          type: "smallcircle-filled",
          size: "30"
        })
      } : {
        t: common_vendor.p({
          type: "star",
          size: "30"
        })
      }, {
        v: common_vendor.t(isNightMode.value ? "白天" : "夜间"),
        w: common_vendor.o(toggleNightMode),
        x: common_vendor.p({
          type: "settings",
          size: "30"
        }),
        y: common_vendor.o(toggleSettingPanel),
        z: common_vendor.sr(footerPopup, "9e68f25e-1", {
          "k": "footerPopup"
        }),
        A: common_vendor.p({
          type: "bottom",
          ["safe-area"]: "false",
          maskClick: true,
          isMask: true,
          maskBackgroundColor: "transparent",
          backgroundColor: "#fff"
        }),
        B: lightness.value,
        C: common_vendor.o(handleLightnessChange),
        D: common_vendor.o(handleLightnessChange),
        E: isKeepLight.value,
        F: common_vendor.o(handleScreenLightToggle),
        G: chapterFontSize.value,
        H: common_vendor.o(handleFontSizeChange),
        I: fanyeType.value === "上下" ? 1 : "",
        J: common_vendor.o(($event) => togglePagingMode("上下")),
        K: fanyeType.value === "平移" ? 1 : "",
        L: common_vendor.o(($event) => togglePagingMode("平移")),
        M: fanyeType.value === "仿真" ? 1 : "",
        N: common_vendor.o(($event) => togglePagingMode("仿真")),
        O: fanyeType.value === "覆盖" ? 1 : "",
        P: common_vendor.o(($event) => togglePagingMode("覆盖")),
        Q: fanyeType.value === "无动画" ? 1 : "",
        R: common_vendor.o(($event) => togglePagingMode("无动画")),
        S: common_vendor.f(backgroundColorList.value, (color, index, i0) => {
          return {
            a: index,
            b: color,
            c: common_vendor.o(($event) => handleBackgroundColorChange(color, index), index)
          };
        }),
        T: common_vendor.sr(settingPopup, "9e68f25e-6", {
          "k": "settingPopup"
        }),
        U: common_vendor.p({
          type: "bottom",
          maskClick: true,
          isMask: true,
          maskBackgroundColor: "transparent"
        }),
        V: bookInfo.value.image,
        W: common_vendor.t(bookInfo.value.name),
        X: common_vendor.t(bookInfo.value.author),
        Y: currentTab.value === "directory"
      }, currentTab.value === "directory" ? {
        Z: common_vendor.f(chapterItemList.value, (item, index, i0) => {
          return {
            a: item.id,
            b: common_vendor.o(($event) => navigateToChapterByDirectory(item, index), item.id),
            c: "9e68f25e-9-" + i0 + ",9e68f25e-8",
            d: common_vendor.p({
              title: item.chapterName,
              clickable: true,
              ["hover-class"]: "uni-list-item-hover"
            })
          };
        })
      } : {
        aa: common_vendor.f(bookmMarkItemList.value, (item, index, i0) => {
          return {
            a: item.id,
            b: "9e68f25e-11-" + i0 + ",9e68f25e-10",
            c: common_vendor.p({
              clickable: true,
              title: item.title,
              ["hover-class"]: "uni-list-item-hover"
            })
          };
        })
      }, {
        ab: common_vendor.sr(directoryPopup, "9e68f25e-7", {
          "k": "directoryPopup"
        }),
        ac: common_vendor.p({
          type: "bottom",
          maskClick: true,
          isMask: true,
          maskBackgroundColor: "transparent"
        })
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9e68f25e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/book/chapter.js.map
