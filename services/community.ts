import { http } from '@/utils/http'
import type { CommonResult, NovelItem, PageParams } from '../types/global'

/**
 * 获取社区推荐小说列表
 * @param queryParams - 查询参数
 * @param pageParams - 分页参数
 * @returns 小说列表数据
 */
export const getCommunityNovelsAPI = (queryParams : any = {}, pageParams : Required<PageParams>) => {
	return http<NovelItem[]>({
		url: '/fanqie/userComments/pageRecommendNovels',
		method: 'GET',
		data: {
			current: pageParams.current,
			size: pageParams.size,
			...queryParams
		}
	})
}

/**
 * 点赞小说
 * @param novelId - 小说ID
 * @returns 操作结果
 */
export const likeNovelAPI = (novelId : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/likeNovel',
		method: 'POST',
		data: {
			novelId
		}
	})
}

/**
 * 收藏小说
 * @param novelId - 小说ID
 * @returns 操作结果
 */
export const saveNovelAPI = (novelId : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/saveNovel',
		method: 'POST',
		data: {
			novelId
		}
	})
}

/**
 * 分享小说
 * @param novelId - 小说ID
 * @returns 操作结果
 */
export const shareNovelAPI = (novelId : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/shareNovel',
		method: 'POST',
		data: {
			novelId
		}
	})
}

/**
 * 获取小说评论列表
 * @param novelId - 小说ID
 * @param pageParams - 分页参数
 * @returns 评论列表数据
 */
export const getNovelCommentsAPI = (novelId : number, pageParams : Required<PageParams>) => {
	return http<CommentItem[]>({
		url: '/fanqie/userComments/getComments',
		method: 'GET',
		data: {
			novelId,
			current: pageParams.current,
			size: pageParams.size
		}
	})
}

/**
 * 发表评论
 * @param novelId - 小说ID
 * @param content - 评论内容
 * @returns 操作结果
 */
export const postCommentAPI = (novelId : number, content : string) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/postComment',
		method: 'POST',
		data: {
			novelId,
			content
		}
	})
}

/**
 * 点赞评论
 * @param commentId - 评论ID
 * @returns 操作结果
 */
export const likeCommentAPI = (commentId : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/likeComment',
		method: 'POST',
		data: {
			commentId
		}
	})
}

/**
 * 取消点赞评论
 * @param commentId - 评论ID
 * @returns 操作结果
 */
export const unlikeCommentAPI = (commentId : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/unlikeComment',
		method: 'POST',
		data: {
			commentId
		}
	})
}

/**
 * 回复评论
 * @param commentId - 评论ID
 * @param content - 回复内容
 * @returns 操作结果
 */
export const replyCommentAPI = (commentId : number, content : string) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/replyComment',
		method: 'POST',
		data: {
			commentId,
			content
		}
	})
}