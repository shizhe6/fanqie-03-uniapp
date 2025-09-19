<template>
	<!-- 小说评论社区主容器 -->
	<view class="novel-community">
		<!-- 书籍滑动容器 - 使用swiper实现垂直滑动 -->
		<swiper class="novel-swiper" vertical :current="currentIndex" @change="handleSwiperChange" circular
			@touchstart="onTouchStart" @touchend="onTouchEnd">
			<swiper-item v-for="(novel, index) in novels" :key="index">
				<view class="novel-card" :class="{ active: currentIndex === index }">
					<!-- 上部分：小说封面区域 -->
					<view class="novel-cover-area"
						:style="{ 'paddingTop': uni.getWindowInfo().safeAreaInsets.top+10 + 'px' }">
						<view class="cover-container">
							<image :src="`${baseURL}${novel.bookImage}`" mode="aspectFill" class="novel-cover"></image>

							<view class="novel-category-tag">{{ novel.category }}</view>
						</view>
						<view class="novel-basic-info">
							<text class="novel-title">{{ novel.bookName }}</text>
							<text class="novel-author">作者: {{ novel.author }}</text>
						</view>
					</view>

					<!-- 下部分：书评区域 -->
					<view class="novel-review-area">
						<view class="review-content">
							<!-- 标签区域 -->
							<view class="tags-section">
								<text class="section-label">内容标签</text>
								<view class="tags-container">
									<view class="tag-item" v-for="(tag, idx) in novel.tags" :key="idx">{{ tag }}</view>
								</view>
							</view>

							<!-- 评论区域 -->
							<view class="comments-section">
								<text class="section-label">读者评论</text>
								<scroll-view scroll-y enable-flex class="comment-scroll-view">
									<view class="comment-item">
										{{novel.commentContent}}
									</view>
								</scroll-view>
							</view>
						</view>
					</view>

					<!-- 右侧：互动按钮区域 -->
					<view class="interaction-buttons">
						<view class="interaction-button like-button" >
							<uni-icons type='heart' size="24"></uni-icons>
						</view>
						<view class="interaction-button comment-button" @click="startReply(index)">
							<uni-icons type='chat' size="24"></uni-icons>
						</view>
						<view class="interaction-button share-button">
							<uni-icons type='redo' size=" 24"></uni-icons>
							<text>分享</text>
						</view>
						<view class="interaction-button save-button">
							<uni-icons type='download' size=" 24"></uni-icons>
							<text>收藏</text>
						</view>
					</view>

					<!-- 滑动提示 -->
					<view class="swipe-hint" v-if="0 === currentIndex">
						<text>上滑查看更多书籍</text>
					</view>
				</view>
			</swiper-item>
		</swiper>
	</view>

	<!-- 评论弹窗组件 -->
	<Comment ref="commentComponentRef" />
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import UniIcons from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue';
import Comment from './comment.vue';

// 导入社区服务接口
import { pageReviewsAPI } from '@/services/review';
// 导入通用分页查询方法
import { commonPageQueryData } from '@/services/global';
import { baseURL } from '@/utils/config';
import { PageParams } from '../../types/global';
import { NovelReviewsEntity } from '../../types/review';

/**
 * 小说数据列表
 * 存储当前显示的所有小说数据
 */
const novels = ref<NovelReviewsEntity[]>([]);

/**
 * 当前显示的小说索引
 * 控制swiper组件显示第几本书
 */
const currentIndex = ref<number>(0);

/**
 * 触摸起始位置Y坐标
 * 记录用户开始触摸屏幕时的垂直位置
 */
const touchStartY = ref<number>(0);

/**
 * 加载状态
 * 'more' - 可加载更多
 * 'loading' - 正在加载中
 */
const loadingStatus = ref<string>('more');

/**
 * 评论组件引用
 */
const commentComponentRef = ref<InstanceType<typeof Comment> | null>(null);
const currentNovelIndex = ref<number>(0);


/**
 * 是否加载完成
 */
const finish = ref<boolean>(false);

/**
 * 是否正在加载
 */
const isLoading = ref<boolean>(true);

/**
 * 分页参数
 */
const pageParams = {
	current: 1,
	size: 10
};

/**
 * 查询参数
 */
const queryParams = ref({});

/**
 * 滑动状态标志
 * 防止一次滑动触发多次切换
 */
const isSwiping = ref<boolean>(false);

/**
 * 触摸开始事件处理函数
 * @param e - 触摸事件对象
 * 记录触摸起始位置
 */
const onTouchStart = (e : TouchEvent) => {
	touchStartY.value = e.touches[0].clientY;
};

/**
 * swiper切换事件处理函数
 * @param e - swiper组件的切换事件对象
 * 处理书籍切换逻辑
 */
const handleSwiperChange = (e : any) => {
	if (!isSwiping.value) {
		currentIndex.value = e.detail.current;
	}
};

/**
 * 触摸结束事件处理函数
 * @param e - 触摸结束事件对象
 * 根据滑动距离判断是否切换书籍
 */
const onTouchEnd = (e : TouchEvent) => {
	// 如果正在处理滑动，直接返回
	if (isSwiping.value) return;

	const touchEndY = e.changedTouches[0].clientY;
	const diff = touchEndY - touchStartY.value;

	// 设置更大的滑动阈值，确保一次只切换一个
	const SWIPE_THRESHOLD = 80;

	// 上滑超过阈值切换到下一个
	if (diff < -SWIPE_THRESHOLD && currentIndex.value < novels.value.length - 1) {
		isSwiping.value = true;
		currentIndex.value++;
		// 延迟重置，确保一次滑动只切换一个
		setTimeout(() => {
			isSwiping.value = false;
		}, 500);
	}
	// 下滑超过阈值切换到上一个
	else if (diff > SWIPE_THRESHOLD && currentIndex.value > 0) {
		isSwiping.value = true;
		currentIndex.value--;
		// 延迟重置，确保一次滑动只切换一个
		setTimeout(() => {
			isSwiping.value = false;
		}, 500);
	}
};



/**
 * 加载更多小说数据
 */
const loadMoreNovels = async () => {
	await commonPageQueryData(
		pageReviewsAPI,
		novels,
		finish,
		isLoading,
		pageParams,
		queryParams
	);
};

/**
 * 监听当前索引变化
 * 当用户滑动到最后一本书时自动加载新数据
 */
watch(currentIndex, (newIndex) => {
	// 当滑到最后一条时加载更多
	if (newIndex === novels.value.length - 1 && !isLoading.value && !finish.value) {
		loadMoreNovels();
	}
});



/**
 * 打开评论弹窗
 * @param index 小说索引
 */
const startReply = (index : number) => {
	currentNovelIndex.value = index;
	// 获取当前小说数据
	const novelData = novels.value[index];
	console.log('准备打开评论弹窗，小说数据:', novelData);
	// 通过调用子组件方法打开弹窗并传递小说数据
	if (commentComponentRef.value && novelData) {
		commentComponentRef.value.openCommentPopup(novelData);
		console.log('成功调用openCommentPopup方法并传递小说数据');
	} else {
		console.warn(commentComponentRef.value ? '小说数据不存在' : '评论组件引用未正确初始化');
	}
}

/**
 * 页面加载时执行
 */
onLoad(async () => {
	try {
		// 初始加载小说数据
		await loadMoreNovels();
	} catch (error) {
		console.error('初始化加载失败:', error);
	}
});
</script>

<style lang="scss" scoped>
// 引入全局样式变量
$primary-color: #4393e2; // 主色调：蓝色
$secondary-color: #ff6b6b; // 次要色调：红色
$accent-color: #4ecdc4; // 强调色：青色
$text-primary: #333; // 主要文字颜色
$text-secondary: #666; // 次要文字颜色
$border-radius: 12px; // 统一圆角值

// 定义6个渐变色
$gradient-1: linear-gradient(90deg, rgba(42, 123, 155, 1) 0%, rgba(87, 199, 133, 1) 50%, rgba(237, 221, 83, 1) 100%);
$gradient-2: linear-gradient(90deg, rgba(124, 58, 237, 1) 0%, rgba(236, 72, 153, 1) 50%, rgba(239, 68, 68, 1) 100%);
$gradient-3: linear-gradient(90deg, rgba(25, 135, 84, 1) 0%, rgba(49, 120, 242, 1) 50%, rgba(102, 16, 242, 1) 100%);
$gradient-4: linear-gradient(90deg, rgba(249, 115, 22, 1) 0%, rgba(234, 88, 12, 1) 50%, rgba(220, 38, 38, 1) 100%);
$gradient-5: linear-gradient(90deg, rgba(59, 130, 246, 1) 0%, rgba(14, 165, 233, 1) 50%, rgba(20, 184, 166, 1) 100%);
$gradient-6: linear-gradient(90deg, rgba(244, 114, 182, 1) 0%, rgba(217, 70, 239, 1) 50%, rgba(168, 85, 247, 1) 100%);

// 小说评论社区页面主容器
.novel-community {
	position: relative;
	height: 100vh;
	// 使用第一个渐变色作为默认背景
	background: $gradient-1;
	overflow: hidden;

	// 小说swiper容器
	.novel-swiper {
		height: 100vh;

		// 小说卡片
		.novel-card {
			position: relative;
			height: 100vh;
			width: 100%;
			overflow: hidden;
			transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
			padding: 5px;
			display: flex;
			flex-direction: column;

			// 卡片激活状态样式
			&.active {
				transform: scale(1.02);
			}

			// 上部分：小说封面区域
			.novel-cover-area {
				flex: 3;
				position: relative;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;

				.cover-container {
					position: relative;
					width: 70%;
					height: 80%;
					display: flex;
					justify-content: center;
					align-items: center;

					.novel-cover {
						max-width: 100%;
						max-height: 100%;
						border-radius: 10px;
						// 增强阴影效果
						box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
						// 增加边框
						border: 4px solid rgba(255, 255, 255, 0.9);
					}

					.novel-category-tag {
						position: absolute;
						top: -10px;
						left: 50%;
						transform: translateX(-50%);
						// 渐变背景色
						background: linear-gradient(90deg, $primary-color, $accent-color);
						color: white;
						padding: 5px 15px;
						border-radius: 20px;
						font-size: 12px;
						font-weight: bold;
						z-index: 2;
						// 添加阴影
						box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
					}
				}

				.novel-basic-info {
					margin-top: 15px;
					text-align: center;
					padding: 0 20px;
					display: flex;
					flex-direction: column;

					.novel-title {
						font-size: 22px;
						font-weight: bold;
						color: $text-primary;
						display: block;
						text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
					}

					.novel-author {
						font-size: 14px;
						color: #555;
						display: block;
						margin-top: 5px;
						font-style: italic;
					}
				}
			}

			// 下部分：书评区域
			.novel-review-area {
				flex: 7;
				width: 94%;
				position: relative;
				background: rgba(255, 255, 255, 0.8);
				border-radius: $border-radius;
				box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
				margin: 10px;
				margin-bottom: 20px;

				.review-content {
					display: flex;
					flex-direction: column;
					height: 100%;
					box-sizing: border-box;

					// 标签区域样式
					.tags-section {
						flex: 1;
						padding: 10px;

						.section-label {
							font-size: 16px;
							font-weight: bold;
							display: block;
							margin-bottom: 12px;
						}

						.tags-container {
							display: flex;
							flex-wrap: wrap;
							gap: 8px;

							.tag-item {
								padding: 6px 15px;
								border-radius: 20px;
								font-size: 14px;
								border: 1px solid rgba(67, 147, 226, 0.3);
								transition: all 0.3s ease;
							}
						}
					}

					// 评论区域样式
					.comments-section {
						padding: 10px;
						flex: 3;
						position: relative;

						.section-label {
							font-size: 16px;
							font-weight: bold;
							display: block;
							margin-bottom: 12px;
						}


						.comment-scroll-view {
							height: 200px; // 设置固定高度以确保滚动正常工作
							width: 100%;
							display: flex;
							flex-direction: column;
							// 确保内容不会被padding撑开
							box-sizing: border-box;
						}

						.comment-item {
							padding: 15px;
							width: 100%;
							min-height: 100px;
							// 确保内容不会被padding和margin撑开
							box-sizing: border-box;
							// 文本样式设置
							white-space: pre-wrap;
							word-break: break-word;
							text-align: justify;
							font-size: 14px;
							color: $text-primary;
							line-height: 1.6;
							// 添加内边距防止文字太靠近边缘
							padding-right: 10px; // 确保右侧不会被遮挡
						}
					}
				}
			}

			// 右侧：互动按钮区域
			.interaction-buttons {
				position: fixed;
				top: 50%;
				right: 10px;
				transform: translateY(-50%);
				display: flex;
				flex-direction: column;
				justify-content: space-around;
				align-items: center;
				z-index: 10;
				padding: 15px 10px;
				// 添加半透明边框
				border: 1px solid rgba(255, 255, 255, 0.3);
				border-radius: $border-radius;

				.interaction-button {
					// 基础交互按钮样式
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					transition: all 0.3s ease;
					padding: 10px 8px;
					margin: 10px 0;
					border-radius: 50px;

					// 点击效果
					&:active {
						background-color: rgba(0, 0, 0, 0.05);
					}


					// 图标样式
					uni-icons {
						font-size: 24px;
						margin-bottom: 3px;
						color: #333;
						transition: color 0.3s ease;
					}

					// 文本样式
					text {
						font-size: 12px;
						font-weight: 500;
						white-space: nowrap;
						color: #333;
						transition: color 0.3s ease;
					}

					// 按钮激活状态样式
					&.active {
						uni-icons {
							color: #ff4d4f;
						}

						text {
							color: #ff4d4f;
						}
					}
				}

				// 点赞按钮动画效果
				.like-button {
					animation: pulse 2s infinite;
				}

				// 点赞按钮脉冲动画
				@keyframes pulse {
					0% {
						transform: scale(1);
					}

					50% {
						transform: scale(1.1);
					}

					100% {
						transform: scale(1);
					}
				}
			}

			// 滑动提示
			.swipe-hint {
				position: absolute;
				bottom: 80px;
				left: 50%;
				transform: translateX(-50%);
				color: $text-primary;
				// 渐变背景
				background: linear-gradient(90deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 240, 240, 0.9) 100%);
				padding: 10px 20px;
				border-radius: 30px;
				font-size: 14px;
				font-weight: 500;
				animation: bounce 2s infinite;
				z-index: 3;
				// 添加阴影和边框
				box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
				border: 1px solid rgba(255, 255, 255, 0.5);
			}

			@keyframes bounce {

				0%,
				20%,
				50%,
				80%,
				100% {
					transform: translateY(0) translateX(-50%);
				}

				40% {
					transform: translateY(-10px) translateX(-50%);
				}

				60% {
					transform: translateY(-5px) translateX(-50%);
				}
			}
		}
	}
}

	// 为不同的小说卡片设置不同的渐变背景
	@for $i from 0 to 6 {
		.novel-swiper >>> .swiper-item:nth-child(#{$i + 1}) {
			.novel-card {
				.novel-cover-area {
					background: nth(($gradient-1, $gradient-2, $gradient-3, $gradient-4, $gradient-5, $gradient-6), $i + 1);
				}
			}
		}
	}
</style>