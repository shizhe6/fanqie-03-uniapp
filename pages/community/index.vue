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
								<scroll-view scroll-x class="comment-scroll" enable-flex>
									<view class="comment-item" v-for="(comment, idx) in novel.reviews" :key="idx">
										<text class="comment-text">{{ comment }}</text>
									</view>
								</scroll-view>
							</view>
						</view>
					</view>

					<!-- 右侧：互动按钮区域 -->
					<view class="interaction-buttons">
						<view class="interaction-button like-button" :class="{ active: novel.likedFlag }"
							@click="toggleLike(index)">
							<uni-icons :type="novel.likedFlag ? 'heart-filled' : 'heart'" size="24"></uni-icons>
							<text>{{ formatNumber(novel.likes) }}</text>
						</view>
						<view class="interaction-button comment-button" :class="{ active: novel.commentedFlag }"
							@click="toggleComment(index)">
							<uni-icons :type="novel.commentedFlag ? 'chat-filled' : 'chat'" size="24"></uni-icons>
							<text>{{ formatNumber(novel.comments) }}</text>
						</view>
						<view class="interaction-button share-button" :class="{ active: novel.sharedFlag }"
							@click="toggleShare(index)">
							<uni-icons :type="novel.sharedFlag ? 'redo-filled' : 'redo'" size="24"></uni-icons>
							<text>分享</text>
						</view>
						<view class="interaction-button save-button" :class="{ active: novel.savedFlag }"
							@click="toggleSave(index)">
							<uni-icons :type="novel.savedFlag ? 'download-filled' : 'download'" size="24"></uni-icons>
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
	<uni-popup ref="commentPopup" type="bottom" :animation="true" :mask-click="false">
		<view class="comment-popup-container">
			<!-- 弹窗顶部：标题和关闭按钮 -->
			<view class="comment-popup-header">
				<text class="comment-count">评论 ({{ novels[currentNovelIndex]?.comments || 0 }})</text>
				<uni-icons type="close" size="20" @click="commentPopup?.close()"></uni-icons>
			</view>

			<!-- 弹窗中部：评论列表，可滚动 -->
			<scroll-view class="comment-list" scroll-y @scrolltolower="loadComments">
				<view class="comment-item" v-for="(comment, index) in comments" :key="comment.id">
					<image :src="comment.userAvatar || `${baseURL}/default-avatar.png`" class="user-avatar"
						mode="aspectFill"></image>
					<view class="comment-content-wrapper">
						<view class="comment-user-info">
							<text class="user-name">{{ comment.userName }}</text>
							<text class="comment-location" v-if="comment.location">来自 {{ comment.location }}</text>
							<text class="comment-time">{{ comment.time }}</text>
						</view>
						<text class="comment-text">{{ comment.content }}</text>
						<view class="comment-actions">
							<view class="comment-like" @click="toggleCommentLike(index)">
								<uni-icons :type="comment.likedFlag ? 'heart-filled' : 'heart'" size="16"
									:color="comment.likedFlag ? '#ff4d4f' : '#999'"></uni-icons>
								<text :class="{ 'liked': comment.likedFlag }">{{ comment.likes }}</text>
							</view>
							<view class="comment-dislike" @click="toggleCommentDislike(index)">
								<uni-icons :type="comment.dislikedFlag ? 'hand-down' : 'hand-down'" size="16"
									:color="comment.dislikedFlag ? '#f56c6c' : '#999'"></uni-icons>
								<text :class="{ 'disliked': comment.dislikedFlag }">{{ comment.dislikes }}</text>
							</view>
							<view class="comment-reply" @click="toggleCommentReply(index)">
								<uni-icons type="chat" size="16" color="#999"></uni-icons>
								<text>回复</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 加载更多提示 -->
				<view class="load-more" v-if="commentLoading">
					<text>加载中...</text>
				</view>

				<!-- 没有更多提示 -->
				<view class="no-more" v-if="comments.length > 0 && !commentLoading && commentsFinish">
					<text>没有更多评论了</text>
				</view>

				<!-- 空状态提示 -->
				<view class="empty-state" v-if="comments.length === 0 && !commentLoading">
					<uni-icons type="chat" size="60" color="#ccc"></uni-icons>
					<text>暂无评论，快来抢沙发吧</text>
				</view>
			</scroll-view>

			<!-- 弹窗底部：输入框和发送按钮 -->
			<view class="comment-input-wrapper">
				<!-- 回复状态显示 -->
				<view class="reply-status" v-if="replyingComment">
					<text>回复 @{{ replyingComment.userName }}</text>
					<uni-icons type="close" size="14" @click="cancelReply"></uni-icons>
				</view>
				<uni-easyinput v-model="commentInput" class="comment-input" placeholder="说点什么..."
					placeholder-style="color: #999" border="none" type="line" maxlength="200"
					show-word-limit></uni-easyinput>
				<button class="send-button" :disabled="!commentInput.trim()" @click="postComment">
					发送
				</button>
			</view>
		</view>
	</uni-popup>
</template>

<script setup lang="ts">
	import { ref, watch, computed } from 'vue';
	import { onLoad } from '@dcloudio/uni-app';
	import UniIcons from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue';
	import UniPopup from '@/uni_modules/uni-popup/components/uni-popup/uni-popup.vue';
	import UniEasyinput from '@/uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.vue';
	// 导入社区服务接口
	import { getCommunityNovelsAPI, likeNovelAPI, saveNovelAPI, shareNovelAPI, getNovelCommentsAPI, postCommentAPI, likeCommentAPI, unlikeCommentAPI, replyCommentAPI } from '@/services/community';
	// 导入通用分页查询方法
	import { commonPageQueryData } from '@/services/global';

	import { baseURL } from '@/utils/config';
	import { NovelItem, CommentItem, PageParams } from '../../types/global';
	/**
	 * 格式化数字为万级单位
	 * @param num - 待格式化的数字值
	 * @returns 格式化后的字符串，大于等于10000时显示为X.X万格式
	 */
	const formatNumber = (num : number) : string => {
		if (num >= 10000) {
			return (num / 10000).toFixed(1) + '万';
		}
		return num.toString();
	};

	/**
	 * 小说数据列表
	 * 存储当前显示的所有小说数据
	 */
	const novels = ref<NovelItem[]>([]);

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
	 * 评论弹窗相关状态
	 */
	const commentPopup = ref<InstanceType<typeof UniPopup> | null>(null);
	const currentNovelIndex = ref<number>(0);
	const comments = ref<CommentItem[]>([]);
	const commentInput = ref<string>('');
	const commentLoading = ref<boolean>(false);
	const commentPageParams = ref<PageParams>({
		current: 1,
		size: 20
	});
	const commentsFinish = ref<boolean>(false);
	const replyingComment = ref<{ id : string, userName : string } | null>(null);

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
	 * 切换小说点赞状态
	 * @param index - 小说在数组中的索引
	 * 点击后切换点赞状态并调用API
	 */
	const toggleLike = async (index : number) => {
		const novel = novels.value[index];
		const prevState = novel.likedFlag;
		const prevLikes = novel.likes;

		try {
			// 先更新本地状态提供即时反馈
			novel.likedFlag = !novel.likedFlag;
			novel.likes = novel.likedFlag ? novel.likes + 1 : novel.likes - 1;
			// 调用点赞API
			await likeNovelAPI(novel.id);
		} catch (error) {
			console.error('点赞失败:', error);
			// 失败时回滚状态
			novel.likedFlag = prevState;
			novel.likes = prevLikes;
			// 提示用户
			uni.showToast({ title: '操作失败', icon: 'none' });
		}
	};

	/**
	 * 切换小说评论状态
	 * @param index - 小说在数组中的索引
	 * 点击后打开评论弹窗
	 */
	const toggleComment = async (index : number) => {
		currentNovelIndex.value = index;
		const novel = novels.value[index];

		// 重置评论相关状态
		comments.value = [];
		commentPageParams.value.current = 1;
		commentsFinish.value = false;
		commentInput.value = '';

		// 打开弹窗
		if (commentPopup.value) {
			commentPopup.value.open();
		}

		// 加载评论列表
		await loadComments();
	};

	/**
	 * 加载评论列表
	 */
	const loadComments = async () => {
		if (commentLoading.value || commentsFinish.value) return;

		commentLoading.value = true;
		const novel = novels.value[currentNovelIndex.value];

		try {
			// 尝试调用API
			try {
				const response = await getNovelCommentsAPI(novel.id, {
					current: commentPageParams.value.current,
					size: commentPageParams.value.size
				});

				// 如果是第一页，直接替换数据；否则追加
				if (commentPageParams.value.current === 1) {
					comments.value = response.data || [];
				} else {
					comments.value = [...comments.value, ...(response.data || [])];
				}

				// 更新分页状态
				if (!response.data || response.data.length < commentPageParams.value.size) {
					commentsFinish.value = true;
				} else {
					commentPageParams.value.current++;
				}
			} catch (apiError) {
				console.log('API调用失败，使用模拟数据:', apiError);

				// API调用失败时，使用模拟数据
				const mockComments : CommentItem[] = generateMockComments(commentPageParams.value.current);

				// 如果是第一页，直接替换数据；否则追加
				if (commentPageParams.value.current === 1) {
					comments.value = mockComments;
				} else {
					comments.value = [...comments.value, ...mockComments];
				}

				// 模拟分页逻辑
				if (commentPageParams.value.current >= 3) {
					commentsFinish.value = true;
				} else {
					commentPageParams.value.current++;
				}
			}
		} catch (error) {
			console.error('加载评论失败:', error);
			uni.showToast({ title: '加载评论失败', icon: 'none' });
		} finally {
			commentLoading.value = false;
		}
	};

	/**
	 * 生成模拟评论数据
	 * @param page - 当前页码
	 * @returns 模拟评论数组
	 */
	const generateMockComments = (page : number) : CommentItem[] => {
		const mockUsers = [
			{ name: '书虫一枚', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
			{ name: '小说控', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
			{ name: '文学爱好者', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' },
			{ name: '睡前阅读', avatar: 'https://randomuser.me/api/portraits/women/4.jpg' },
			{ name: '爱书如命', avatar: 'https://randomuser.me/api/portraits/men/5.jpg' }
		];

		const mockContents = [
			'这本书写得太好了，情节跌宕起伏，人物刻画也很生动！强烈推荐给大家。',
			'作者的文笔很细腻，读起来很舒服，就是更新有点慢，希望能快点更新。',
			'主角的性格我很喜欢，剧情也很紧凑，一口气看了几十章，根本停不下来！',
			'这本书的构思很新颖，设定也很有趣，是近期看到的比较好的作品了。',
			'刚开始看觉得一般，越往后越精彩，伏笔很多，值得细细品味。',
			'男女主的互动太甜了，看得我全程姨母笑，希望他们能有个好结局。',
			'世界观设定很宏大，作者的知识面很广，很多细节都处理得很到位。',
			'配角的形象也很丰满，没有脸谱化，每个角色都有自己的特点和故事。',
			'情节紧凑不拖沓，节奏把握得很好，是一部值得一读的佳作。',
			'文笔流畅，代入感强，看完之后让人回味无穷。'
		];

		const comments : CommentItem[] = [];
		const startIndex = (page - 1) * commentPageParams.value.size;

		// 模拟地点列表
		const mockLocations = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京', '西安', '重庆'];

		// 每页生成固定数量的评论
		for (let i = 0; i < commentPageParams.value.size; i++) {
			const userIndex = (startIndex + i) % mockUsers.length;
			const contentIndex = (startIndex + i) % mockContents.length;
			const locationIndex = (startIndex + i) % mockLocations.length;
			const user = mockUsers[userIndex];

			// 生成随机时间
			const now = new Date();
			const randomDays = Math.floor(Math.random() * 30);
			const commentTime = new Date(now.getTime() - randomDays * 24 * 60 * 60 * 1000);
			const formattedTime = `${commentTime.getMonth() + 1}月${commentTime.getDate()}日`;

			comments.push({
				id: startIndex + i + 1,
				userId: userIndex + 1,
				userName: user.name,
				userAvatar: user.avatar,
				content: mockContents[contentIndex],
				time: formattedTime,
				likes: Math.floor(Math.random() * 50),
				dislikes: Math.floor(Math.random() * 10),
				likedFlag: false,
				dislikedFlag: false,
				location: mockLocations[locationIndex]
			});
		}

		return comments;
	};

	/**
	 * 取消回复
	 */
	const cancelReply = () => {
		replyingComment.value = null;
		commentInput.value = '';
	};

	/**
	 * 发表评论
	 */
	const postComment = async () => {
		if (!commentInput.value.trim()) {
			uni.showToast({ title: '评论内容不能为空', icon: 'none' });
			return;
		}

		const novel = novels.value[currentNovelIndex.value];

		try {
			let content = commentInput.value.trim();

			// 如果是回复评论
			if (replyingComment.value) {
				// 调用回复API
				await replyCommentAPI(replyingComment.value.id, content);
				// 清空回复状态
				replyingComment.value = null;
			} else {
				// 调用发送评论API
				await postCommentAPI(novel.id, content);
			}

			// 更新本地状态
			novel.comments++;
			novel.commentedFlag = true;

			// 重置输入框并刷新评论列表
			commentInput.value = '';
			commentPageParams.value.current = 1;
			commentsFinish.value = false;
			await loadComments();

			uni.showToast({ title: '评论成功', icon: 'success' });
		} catch (error) {
			console.error('发表评论失败:', error);
			uni.showToast({ title: '评论失败', icon: 'none' });
		}
	};

	/**
 * 切换评论点赞状态
 * @param commentIndex - 评论在数组中的索引
 */
	const toggleCommentLike = async (commentIndex : number) => {
		const comment = comments.value[commentIndex];
		const prevState = comment.likedFlag;
		const prevLikes = comment.likes;
		const prevDislikedState = comment.dislikedFlag;
		const prevDislikes = comment.dislikes;

		try {
			// 先更新本地状态提供即时反馈
			comment.likedFlag = !comment.likedFlag;
			comment.likes = comment.likedFlag ? comment.likes + 1 : comment.likes - 1;

			// 如果已经点了不喜欢，取消不喜欢
			if (!prevState && comment.dislikedFlag) {
				comment.dislikedFlag = false;
				comment.dislikes--;
			}

			// 调用点赞API
			await likeCommentAPI(comment.id);
		} catch (error) {
			console.error('评论点赞失败:', error);
			// 失败时回滚状态
			comment.likedFlag = prevState;
			comment.likes = prevLikes;
			comment.dislikedFlag = prevDislikedState;
			comment.dislikes = prevDislikes;
			uni.showToast({ title: '操作失败', icon: 'none' });
		}
	};

	/**
	 * 切换评论不喜欢状态
	 * @param commentIndex - 评论在数组中的索引
	 */
	const toggleCommentDislike = async (commentIndex : number) => {
		const comment = comments.value[commentIndex];
		const prevState = comment.dislikedFlag;
		const prevDislikes = comment.dislikes;
		const prevLikedState = comment.likedFlag;
		const prevLikes = comment.likes;

		try {
			// 先更新本地状态提供即时反馈
			comment.dislikedFlag = !comment.dislikedFlag;
			comment.dislikes = comment.dislikedFlag ? comment.dislikes + 1 : comment.dislikes - 1;

			// 如果已经点了赞，取消点赞
			if (!prevState && comment.likedFlag) {
				comment.likedFlag = false;
				comment.likes--;
			}

			// 注意：这里没有实际的dislike API调用，只是模拟
			// 在实际项目中应该调用真实的API
			console.log('切换评论不喜欢状态:', comment.id, comment.dislikedFlag);
		} catch (error) {
			console.error('评论不喜欢操作失败:', error);
			// 失败时回滚状态
			comment.dislikedFlag = prevState;
			comment.dislikes = prevDislikes;
			comment.likedFlag = prevLikedState;
			comment.likes = prevLikes;
			uni.showToast({ title: '操作失败', icon: 'none' });
		}
	};

	/**
	 * 回复评论
	 * @param commentIndex - 评论在数组中的索引
	 */
	const toggleCommentReply = (commentIndex : number) => {
		const comment = comments.value[commentIndex];
		// 聚焦到输入框
		commentInput.value = `@${comment.userName} `;
		// 滚动到底部，确保输入框可见
		setTimeout(() => {
			// 在实际项目中可以通过ref获取输入框并调用focus方法
			// 但由于uni-easyinput的限制，可能需要特殊处理
			console.log('回复评论:', comment.id, comment.userName);
		}, 100);
	};

	/**
	 * 切换小说分享状态
	 * @param index - 小说在数组中的索引
	 * 点击后切换分享状态并调用API
	 */
	const toggleShare = async (index : number) => {
		const novel = novels.value[index];
		const prevState = novel.sharedFlag;

		try {
			// 先更新本地状态提供即时反馈
			novel.sharedFlag = !novel.sharedFlag;
			// 调用分享API
			await shareNovelAPI(novel.id);
			// 显示分享提示
			uni.showToast({ title: '分享成功', icon: 'success' });
		} catch (error) {
			console.error('分享失败:', error);
			// 失败时回滚状态
			novel.sharedFlag = prevState;
			// 提示用户
			uni.showToast({ title: '操作失败', icon: 'none' });
		}
	};

	/**
	 * 切换小说收藏状态
	 * @param index - 小说在数组中的索引
	 * 点击后切换收藏状态并调用API
	 */
	const toggleSave = async (index : number) => {
		const novel = novels.value[index];
		const prevState = novel.savedFlag;

		try {
			// 先更新本地状态提供即时反馈
			novel.savedFlag = !novel.savedFlag;
			// 调用收藏API
			await saveNovelAPI(novel.id);
		} catch (error) {
			console.error('收藏失败:', error);
			// 失败时回滚状态
			novel.savedFlag = prevState;
			// 提示用户
			uni.showToast({ title: '操作失败', icon: 'none' });
		}
	};



	/**
	 * 使用通用分页方法加载小说数据
	 */
	const pageQueryNovelsData = async () => {
		await commonPageQueryData(
			getCommunityNovelsAPI,
			novels,
			finish,
			isLoading,
			pageParams,
			queryParams
		);

		// 添加模拟评论数据（仅用于展示效果）
		if (novels.value.length > 0) {
			novels.value.forEach((novel, idx) => {
				// 确保novels对象有id属性
				if (!novel.id) {
					novel.id = idx + 1;
				}

				// 增加评论数
				if (!novel.comments) {
					novel.comments = Math.floor(Math.random() * 50) + 5;
				}
			});
		}
	};

	/**
	 * 加载更多小说数据
	 */
	const loadMoreNovels = async () => {
		if (isLoading.value || finish.value) return;

		try {
			// 使用通用分页方法加载更多数据
			await pageQueryNovelsData();
		} catch (error) {
			console.error('加载更多失败:', error);
		}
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
	 * 页面加载时执行
	 */
	onLoad(async () => {
		try {
			// 初始加载小说数据
			await pageQueryNovelsData();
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

	// 小说评论社区页面主容器
	.novel-community {
		position: relative;
		height: 100vh;
		// 渐变背景
		background: #2A7B9B;
		background: linear-gradient(90deg, rgba(42, 123, 155, 1) 0%, rgba(87, 199, 133, 1) 50%, rgba(237, 221, 83, 1) 100%);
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

							.section-label {
								font-size: 16px;
								font-weight: bold;
								display: block;
								margin-bottom: 12px;
							}

							.comment-scroll {
								width: 100%;
								white-space: nowrap;
								display: flex;
								overflow-x: auto;

								.comment-item {
									margin-right: 15px;
									padding: 15px;
									min-width: 300px;
									white-space: normal;
									transition: all 0.3s ease;

									&:last-child {
										margin-right: 0;
									}

									.comment-text {
										font-size: 15px;
										color: $text-secondary;
										line-height: 1.8;
										display: block;
									}

									// 点击效果
									&:active {
										transform: scale(1.02);
										box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
									}
								}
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

	/* 评论弹窗样式 */
	.comment-popup-container {
		display: flex;
		flex-direction: column;
		height: 80vh;
		background-color: #fff;
		border-top-left-radius: 20px;
		border-top-right-radius: 20px;
	}

	/* 弹窗顶部样式 */
	.comment-popup-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 15px 20px;
		border-bottom: 1px solid #eee;
		background-color: #fff;
	}

	.comment-count {
		font-size: 16px;
		font-weight: bold;
		color: $text-primary;
	}

	/* 评论列表样式 */
	.comment-list {
		flex: 1;
		overflow-y: auto;
		padding: 15px;
		background-color: #f8f8f8;
	}

	/* 单条评论样式 */
	.comment-item {
		display: flex;
		padding: 10px 0;
		border-bottom: 1px solid #eee;
	}

	.comment-item:last-child {
		border-bottom: none;
	}

	.user-avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		margin-right: 12px;
	}

	.comment-content-wrapper {
		flex: 1;
	}

	.comment-user-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 6px;
		flex-wrap: wrap;
	}

	.user-name {
		font-size: 14px;
		font-weight: 500;
		color: $text-primary;
		margin-right: 10px;
	}

	.comment-location {
		font-size: 12px;
		color: #999;
		margin-right: 10px;
	}

	.comment-time {
		font-size: 12px;
		color: #999;
	}

	.comment-text {
		font-size: 14px;
		color: $text-secondary;
		line-height: 1.6;
		display: block;
		margin-bottom: 8px;
	}

	.comment-actions {
		display: flex;
		justify-content: flex-start;
		align-items: center;
		gap: 15px;
	}

	.comment-like,
	.comment-dislike,
	.comment-reply {
		display: flex;
		align-items: center;
		padding: 4px 10px;
		border-radius: 15px;
		background-color: #f0f0f0;
		transition: all 0.3s ease;
	}

	.comment-like:active,
	.comment-dislike:active,
	.comment-reply:active {
		transform: scale(0.95);
	}

	.comment-like text,
	.comment-dislike text,
	.comment-reply text {
		font-size: 12px;
		color: #999;
		margin-left: 4px;
	}

	.comment-like text.liked {
		color: #ff4d4f;
	}

	.comment-dislike text.disliked {
		color: #f56c6c;
	}

	/* 加载更多样式 */
	.load-more {
		text-align: center;
		padding: 15px;
		color: #999;
		font-size: 14px;
	}

	/* 没有更多评论样式 */
	.no-more {
		text-align: center;
		padding: 15px;
		color: #999;
		font-size: 14px;
	}

	/* 空状态样式 */
	.empty-state {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		height: 200px;
		color: #999;
	}

	.empty-state text {
		margin-top: 10px;
		font-size: 14px;
	}

	/* 评论输入框样式 */
	.comment-input-wrapper {
		display: flex;
		flex-direction: column;
		padding: 10px 20px;
		background-color: #fff;
		border-top: 1px solid #eee;
		gap: 10px;
	}

	.reply-status {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 10px;
		background-color: #f0f0f0;
		border-radius: 15px;
	}

	.reply-status text {
		font-size: 13px;
		color: #666;
	}

	.comment-input {
		flex: 1;
		height: 80px;
		background-color: #f0f0f0;
		border-radius: 20px;
		padding: 10px 20px;
		margin-right: 10px;
	}

	.send-button {
		width: 80px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		background-color: $primary-color;
		color: #fff;
		border-radius: 20px;
		font-size: 14px;
	}

	.send-button:disabled {
		background-color: #ccc;
		color: #fff;
	}
</style>