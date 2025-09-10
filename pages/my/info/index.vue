<template>
	<!-- 用户信息页面容器 -->
	<view class="user-info-page">
		<!-- 顶部Tab栏 -->
		<view class="tab-bar">
			<view v-for="(tab, index) in tabs" :key="index" @click="handleTabChange(index)" class="tab-item"
				:class="{ 'active': activeTab === index }">{{ tab }}</view>
		</view>

		<!-- Tab内容区域 -->
		<view class="tab-content">
			<view v-for="(user, idx) in currentTabData" :key="idx" class="user-item">
				<view class="user-info">
					<!-- 头像 -->
					<image :src="user.avatar" alt="用户头像" class="user-avatar"></image>
					<view class="user-details">
						<!-- 名称 -->
						<view class="user-name">{{ user.name }}</view>
						<!-- 概述 -->
						<view class="user-description">{{ user.description }}</view>
					</view>
				</view>
				<!-- 关注按钮 -->
				<button @click="handleFollowToggle(user)"
					:class="user.isFollowed ? 'followed-button' : 'follow-button'">{{ user.isFollowed ? '已关注' : '关注' }}</button>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue';

	/**
	 * Tab标签数据
	 */
	const tabs = ['看过的人', '推荐', '关注', '粉丝'];

	/**
	 * 当前激活的Tab索引
	 */
	const activeTab = ref(0);

	/**
	 * 模拟用户数据
	 */
	const userData = {
		0: [ // 看过的人
			{
				id: 1,
				avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
				name: '张三',
				description: '前端开发工程师',
				isFollowed: false
			},
			{
				id: 2,
				avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
				name: '李四',
				description: 'UI设计师',
				isFollowed: true
			},
		],
		1: [ // 推荐
			{
				id: 3,
				avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
				name: '王五',
				description: '后端开发工程师',
				isFollowed: false
			},
			{
				id: 4,
				avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
				name: '赵六',
				description: '产品经理',
				isFollowed: false
			},
		],
		2: [ // 关注
			{
				id: 5,
				avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
				name: '钱七',
				description: '测试工程师',
				isFollowed: true
			},
			{
				id: 6,
				avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
				name: '孙八',
				description: '运维工程师',
				isFollowed: true
			},
		],
		3: [ // 粉丝
			{
				id: 7,
				avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
				name: '周九',
				description: '学生',
				isFollowed: false
			},
			{
				id: 8,
				avatar: 'https://randomuser.me/api/portraits/women/8.jpg',
				name: '吴十',
				description: '自由职业者',
				isFollowed: false
			},
		]
	};

	/**
	 * 根据当前激活的Tab获取对应数据
	 */
	const currentTabData = computed(() => {
		return userData[activeTab.value] || [];
	});

	/**
	 * 处理Tab切换
	 * @param index - 目标Tab索引
	 */
	const handleTabChange = (index : number) => {
		activeTab.value = index;
	};

	/**
	 * 切换关注状态
	 * @param user - 用户对象
	 */
	const handleFollowToggle = (user : any) => {
		user.isFollowed = !user.isFollowed;
	};
</script>

<style scoped lang="scss">
	/* 用户信息页面容器 */
	.user-info-page {
		display: flex;
		flex-direction: column;
		height: 100%;

		/* Tab栏 */
		.tab-bar {
			display: flex;
			border-bottom: 1px solid #e5e7eb;
			margin: 10px;

			/* Tab项 */
			.tab-item {
				flex: 1;
				text-align: center;
				padding: 12px 0;
				cursor: pointer;

				/* 激活状态 */
				&.active {
					background-color: #f3e5f5;
					color: #333333;
					transform: scale(1.05);
				}
			}
		}

		/* Tab内容区域 */
		.tab-content {
			flex: 1;
			overflow-y: auto;

			/* 用户项 */
			.user-item {
				padding: 16px;
				border-bottom: 1px solid #e5e7eb;
				display: flex;
				align-items: center;
				justify-content: space-between;

				/* 用户信息 */
				.user-info {
					display: flex;
					align-items: center;

					/* 用户头像 */
					.user-avatar {
						width: 48px;
						height: 48px;
						border-radius: 50%;
						margin-right: 16px;
					}

					/* 用户详情 */
					.user-details {
						flex: 1;

						/* 用户名 */
						.user-name {
							font-size: 18px;
							font-weight: 600;
						}

						/* 用户描述 */
						.user-description {
							font-size: 14px;
							color: #6b7280;
						}
					}
				}

				/* 关注按钮 */
				.follow-button {
					padding: 4px 12px;
					border-radius: 4px;
					background-color: #3b82f6;
					color: white;
					border: none;
					cursor: pointer;
				}

				/* 已关注按钮 */
				.followed-button {
					padding: 4px 12px;
					border-radius: 4px;
					background-color: #e5e7eb;
					color: #374151;
					border: none;
					cursor: pointer;
				}
			}
		}
	}
</style>