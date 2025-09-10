<template>
	<view class="book-review-community">

		<!-- 书籍滑动容器 - 使用swiper实现垂直滑动 -->
		<swiper class="book-swiper" vertical height="100%" :current="currentIndex"
			@change="handleSwiperChange" @touchstart="onTouchStart" @touchend="onTouchEnd">
			<swiper-item v-for="(novel, index) in novels" :key="index">
				<view class="book-card" :class="{ 'active': currentIndex === index }">
					<!-- 上部分：书籍封面区域 (占屏幕50%) -->
					<view class="book-cover-section">
						<view class="cover-container">
							<image :src="novel.cover" mode="aspectFit" class="book-cover"></image>
							<view class="book-category-tag">{{ novel.category }}</view>
						</view>
						<view class="book-basic-info">
							<text class="book-title">{{ novel.title }}</text>
							<text class="book-author">作者: {{ novel.author }}</text>
						</view>
					</view>

					<!-- 下部分：书评区域 (占屏幕50%) -->
					<view class="book-review-section">
						<scroll-view scroll-y class="review-content">
							<view class="review-item">
								<text class="review-label">内容概述</text>
								<text class="review-text">{{ novel.brief }}</text>
							</view>

							<view class="review-item">
								<text class="review-label">风格特点</text>
								<text class="review-text">{{ novel.style }}</text>
							</view>

							<view class="review-item">
								<text class="review-label">读者好评</text>
								<text class="review-text">{{ novel.advantages }}</text>
							</view>

							<view class="review-item">
								<text class="review-label">有待改进</text>
								<text class="review-text">{{ novel.disadvantages }}</text>
							</view>
						</scroll-view>
					</view>

					<!-- 底部：互动按钮区域 -->
					<view class="interaction-bar">
						<view class="interaction-button like-button" @click="toggleLike(index)">
							<uni-icons :type="novel.isLiked ? 'heart-filled' : 'heart'"
								:color="novel.isLiked ? '#ff4d4f' : '#333'"
								size="24"></uni-icons>
							<text>{{ formatNumber(novel.likes) }}</text>
						</view>
						<view class="interaction-button comment-button">
							<uni-icons type="comment" color="#333" size="24"></uni-icons>
							<text>{{ formatNumber(novel.comments) }}</text>
						</view>
						<view class="interaction-button share-button">
							<uni-icons type="share" color="#333" size="24"></uni-icons>
							<text>分享</text>
						</view>
						<view class="interaction-button save-button">
							<uni-icons type="download" color="#333" size="24"></uni-icons>
							<text>收藏</text>
						</view>
					</view>

					<!-- 滑动提示 -->
					<view class="swipe-hint" v-if="index === currentIndex">
						<text>上滑查看更多书籍</text>
					</view>
				</view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script setup lang="ts">
	import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
	import { onLoad } from '@dcloudio/uni-app';
	import UniIcons from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue';
	import UniLoadMore from '@/uni_modules/uni-load-more/components/uni-load-more/uni-load-more.vue';

	/**
	 * 格式化数字为万级单位
	 * @param num - 原始数字
	 * @returns 格式化后的字符串
	 */
	const formatNumber = (num: number): string => {
		if (num >= 10000) {
			return (num / 10000).toFixed(1) + '万';
		}
		return num.toString();
	};

	/**
	 * 小说数据类型定义
	 */
	interface NovelItem {
		id : number;
		title : string;
		author : string;
		cover : string;
		category : string;
		brief : string;
		style : string;
		advantages : string;
		disadvantages : string;
		likes : number;
		comments : number;
		isLiked : boolean;
	}

	/**
	 * 小说数据列表
	 */
	const novels = ref<NovelItem[]>([]);

	/**
	 * 当前显示的小说索引
	 */
	const currentIndex = ref<number>(0);

	/**
	 * 触摸起始位置
	 */
	const touchStartY = ref<number>(0);

	/**
	 * 加载状态
	 */
	const loadingStatus = ref<string>('more');

	/**
	 * 触摸开始事件
	 */
	const onTouchStart = (e : TouchEvent) => {
		touchStartY.value = e.touches[0].clientY;
	};

	/**
	 * 是否正在处理滑动切换
	 */
	const isSwiping = ref<boolean>(false);

	/**
	 * 处理swiper切换事件
	 * @param e - 切换事件对象
	 */
	const handleSwiperChange = (e : any) => {
		if (!isSwiping.value) {
			currentIndex.value = e.detail.current;
		}
	};

	/**
	 * 触摸结束事件 - 处理滑动切换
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
	 * 切换点赞状态
	 * @param index - 小说索引
	 */
	const toggleLike = (index : number) => {
		const novel = novels.value[index];
		if (novel.isLiked) {
			novel.likes--;
		} else {
			novel.likes++;
		}
		novel.isLiked = !novel.isLiked;
	};

	/**
	 * 生成假数据
	 * @param count - 生成数量
	 * @returns 小说数据数组
	 */
	// 静态计数器，确保ID唯一性
	let novelIdCounter = 0;

	const generateFakeNovels = (count : number) : NovelItem[] => {
		const categories = ['玄幻', '言情', '悬疑', '科幻', '历史'];
		const titles = [
			'星辰变', '遮天', '完美世界', '诡秘之主', '庆余年',
			'斗罗大陆', '斗破苍穹', '凡人修仙传', '盗墓笔记', '鬼吹灯',
			'三体', '球状闪电', '流浪地球', '明朝那些事儿', '大秦帝国'
		];
		const authors = [
			'我吃西红柿', '辰东', '天蚕土豆', '爱潜水的乌贼', '猫腻',
			'唐家三少', '忘语', '南派三叔', '天下霸唱', '刘慈欣',
			'当年明月', '孙皓晖', '烽火戏诸侯', 'priest', '墨香铜臭'
		];
		const briefs = [
			'一部奇幻修真小说，讲述了少年秦羽的成长故事。',
			'天地异象频发，神秘宝物现世，少年叶凡踏上征程。',
			'石昊为追寻父母足迹，踏遍千山万水，历经种种磨难。',
			'蒸汽与机械的世界，克苏鲁神话与SCP元素融合。',
			'范闲从现代穿越到庆国，开启了一段传奇人生。',
			'唐三带着唐门绝技来到斗罗大陆，成为一代魂师。',
			'萧炎从废柴崛起，成为斗气大陆的巅峰强者。',
			'韩立从一个普通山村少年，成长为修仙界的大能。',
			'吴邪等人探寻古代墓葬中的秘密，遭遇各种危险。',
			'胡八一等人倒斗探险，揭开一个个神秘谜团。',
			'地球文明与三体文明的碰撞，宇宙黑暗森林法则。',
			'球状闪电与宏原子的奥秘，科学家的探索之旅。',
			'太阳即将毁灭，人类带着地球寻找新家园。',
			'明朝历史通俗解读，从朱元璋到崇祯的三百年。',
			'战国末期，秦国崛起，统一六国的历史长卷。'
		];
		const styles = [
			'热血冒险', '悬疑推理', '浪漫爱情', '硬科幻', '历史纪实',
			'修真玄幻', '都市生活', '穿越时空', '恐怖惊悚', '轻小说'
		];
		const advantages = [
			'情节紧凑，悬念迭起', '人物塑造立体', '世界观构建宏大',
			'文笔细腻，情感真挚', '逻辑严谨，设定新颖', '节奏把控到位'
		];
		const disadvantages = [
			'后期节奏拖沓', '部分情节俗套', '人物动机不足',
			'结局仓促', '感情线生硬', '更新不稳定'
		];

		const result : NovelItem[] = [];
		for (let i = 0; i < count; i++) {
			// 递增计数器确保ID唯一
			novelIdCounter++;
			const randomTitle = titles[Math.floor(Math.random() * titles.length)];
			const randomAuthor = authors[Math.floor(Math.random() * authors.length)];
			const randomCategory = categories[Math.floor(Math.random() * categories.length)];
			const randomBrief = briefs[Math.floor(Math.random() * briefs.length)];
			const randomStyle = styles[Math.floor(Math.random() * styles.length)];
			const randomAdvantage = advantages[Math.floor(Math.random() * advantages.length)];
			const randomDisadvantage = disadvantages[Math.floor(Math.random() * disadvantages.length)];
			const randomLikes = Math.floor(Math.random() * 10000) + 100;
			const randomComments = Math.floor(Math.random() * 500) + 10;

			result.push({
				id: novelIdCounter,
				title: randomTitle,
				author: randomAuthor,
				cover: `https://picsum.photos/seed/novel${novelIdCounter}/600/1200`,
				category: randomCategory,
				brief: randomBrief,
				style: randomStyle,
				advantages: randomAdvantage,
				disadvantages: randomDisadvantage,
				likes: randomLikes,
				comments: randomComments,
				isLiked: false
			});
		}
		return result;
	};

	/**
	 * 加载更多小说，每次加载10条并覆盖之前的数据
	 */
	const loadMoreNovels = () => {
		if (loadingStatus.value === 'loading') return;

		loadingStatus.value = 'loading';
		// 模拟网络请求延迟
		setTimeout(() => {
			const newNovels = generateFakeNovels(10);
			// 覆盖之前的数据
			novels.value = newNovels;
			// 重置当前索引到0
			currentIndex.value = 0;

			loadingStatus.value = 'more';
		}, 1000);
	};

	/**
	 * 监听currentIndex变化，实现自动加载更多
	 */
	watch(currentIndex, (newIndex) => {
		// 当滑到最后一条时加载更多
		if (newIndex === novels.value.length - 1 && loadingStatus.value === 'more') {
			loadMoreNovels();
		}
	});

	/**
	 * 打开搜索
	 */
	const openSearch = () => {
		uni.navigateTo({
			url: '/pages/search/index'
		});
	};

	/**
	 * 页面加载时执行
	 */
	onLoad(() => {
		// 初始加载小说数据
		novels.value = generateFakeNovels(10);
	});
</script>

<style lang="scss" scoped>
	// 书评社区页面容器
	.book-review-community {
		position: relative;
		height: 100vh;
		background-color: #f8f8f8;
		overflow: hidden;

		// 书籍swiper容器
		.book-swiper {
			height: 100%;
			width: 100%;

			// 书籍卡片
			.book-card {
				position: relative;
				height: 100vh;
				width: 100%;
				overflow: hidden;
				transition: all 0.5s ease;
				background-color: #fff;

				&.active {
					opacity: 1;
					transform: translateY(0);
				}

				// 上部分：书籍封面区域
				.book-cover-section {
					height: 50%;
					position: relative;
					background-color: #f0f0f0;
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

						.book-cover {
							max-width: 100%;
							max-height: 100%;
							border-radius: 8px;
							box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
						}

						.book-category-tag {
							position: absolute;
							top: -10px;
							left: 50%;
							transform: translateX(-50%);
							background-color: #4393e2;
							color: white;
							padding: 3px 12px;
							border-radius: 15px;
							font-size: 12px;
							z-index: 2;
						}
					}

					.book-basic-info {
						margin-top: 15px;
						text-align: center;
						padding: 0 20px;

						.book-title {
							font-size: 20px;
							font-weight: bold;
							color: #333;
							display: block;
						}

						.book-author {
							font-size: 14px;
							color: #666;
							display: block;
							margin-top: 5px;
						}
					}
				}

				// 下部分：书评区域
				.book-review-section {
					height: 50%;
					width: 100%;
					position: relative;

					.review-content {
						height: 100%;
						padding: 20px;

						.review-item {
							margin-bottom: 15px;

							.review-label {
								font-size: 16px;
								font-weight: bold;
								color: #333;
								display: block;
								margin-bottom: 8px;
							}

							.review-text {
								font-size: 14px;
								color: #666;
								line-height: 1.6;
							}
						}
					}
				}

				// 底部：互动按钮栏
				.interaction-bar {
					position: fixed;
					bottom: 0;
					left: 0;
					right: 0;
					height: 60px;
					background-color: #fff;
					border-top: 1px solid #eee;
					display: flex;
					justify-content: space-around;
					align-items: center;
					z-index: 10;

					.interaction-button {
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;

						uni-icons {
							font-size: 22px;
							margin-bottom: 3px;
						}

						text {
							font-size: 12px;
							color: #666;
						}
					}

					.like-button {
						animation: pulse 2s infinite;
					}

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
					bottom: 70px;
					left: 50%;
					transform: translateX(-50%);
					color: #333;
					background-color: rgba(255, 255, 255, 0.8);
					padding: 8px 15px;
					border-radius: 20px;
					font-size: 14px;
					animation: bounce 2s infinite;
					z-index: 3;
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
</style>
	// 抖音风格社区页面容器
	.douyin-style-community {
		position: relative;
		height: 100vh;
		background-color: #000;
		overflow: hidden;

		// 小说swiper容器
		.novel-swiper-container {
			height: 100%;
			width: 100%;
			// 移除顶部padding，让图片能够填满整个高度

			// 小说卡片
			.novel-card {
				position: relative;
				height: 100vh;
				width: 100%;
				overflow: hidden;
				transition: all 0.5s ease;

				&.active {
					opacity: 1;
					transform: translateY(0);
				}

				// 小说封面
				.novel-cover-container {
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					bottom: 0;
					z-index: 1;

					.novel-cover {
						width: 100%;
						height: 100%;
						object-fit: cover;
					}

					// 分类标签
					.novel-category-tag {
						position: absolute;
						top: 20px;
						left: 20px;
						background-color: rgba(67, 147, 226, 0.8);
						color: white;
						padding: 5px 10px;
						border-radius: 15px;
						font-size: 14px;
						z-index: 2;
					}
				}

				// 小说信息
				.novel-info {
					position: absolute;
					bottom: 120px;
					left: 0;
					right: 0;
					padding: 20px;
					color: white;
					background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
					z-index: 2;

					.novel-title {
						font-size: 24px;
						font-weight: bold;
						margin-bottom: 10px;
						display: block;
					}

					.novel-author {
						font-size: 16px;
						margin-bottom: 15px;
						display: block;
						opacity: 0.9;
					}

					.novel-details {
						margin-bottom: 10px;

						.detail-label {
							font-size: 14px;
							font-weight: bold;
							color: #ffcc00;
							margin-right: 5px;
						}

						.detail-content {
							font-size: 14px;
							line-height: 1.5;
							display: -webkit-box;
							-webkit-line-clamp: 2;
							-webkit-box-orient: vertical;
							overflow: hidden;
						}
					}
				}

				// 互动区域
				.interaction-area {
					position: absolute;
					bottom: 30px;
					right: 20px;
					display: flex;
					flex-direction: column;
					gap: 25px;
					z-index: 2;

					.like-button,
					.comment-button,
					.share-button,
					.save-button {
						display: flex;
						flex-direction: column;
						align-items: center;
						color: white;

						uni-icons {
							font-size: 28px;
							margin-bottom: 5px;
						}

						text {
							font-size: 14px;
						}
					}

					.like-button {
						animation: pulse 2s infinite;
					}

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
					bottom: 180px;
					left: 50%;
					transform: translateX(-50%);
					color: white;
					background-color: rgba(0, 0, 0, 0.5);
					padding: 8px 15px;
					border-radius: 20px;
					font-size: 14px;
					animation: bounce 2s infinite;
					z-index: 3;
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
</style>