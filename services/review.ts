import { CommonResult, PageParams, PageResult } from '../types/global'
import { ReviewItem, SearchParam } from '../types/review'
import { http } from '@/utils/http'

/**
 * 新增用户评论表
 * @param data 
 * @returns  
 */
export const addCommentAPI = (data : ReviewItem) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/addComment',
		method: 'POST',
		data
	})
}


/**
 * 校验是否已经评论过
 * 
 */
export const checkCommentedAPI = (data : { bookId : number }) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/checkCommented',
		method: 'GET',
		data
	})
}

/**
 * 点赞书评
 * @param id 书评id
 * @returns 响应数据
 */
export const likeReviewAPI = (id : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/likeReview',
		method: 'GET',
		data: {
			id
		}
	})
}

/**
 * 取消点赞
 * @param id 书评id
 * @returns 响应数据
 */
export const unLikeReviewAPI = (id : number) => {
	return http<CommonResult>({
		url: '/fanqie/userComments/unLikeReview',
		method: 'GET',
		data: {
			id
		}
	})
}


/**
 *  分页查询书评列表
 * @param bookId 图书id
 * @param pageParams 分页参数
 * @returns 书评列表
 */
export const pageReviewsAPI = (
	param : SearchParam,
	pageParams : PageParams,
) => {
	return http<PageResult<ReviewItem[]>>({
		url: '/fanqie/userComments/pageReviews',
		method: 'GET',
		data: {
			current: pageParams.current,
			size: pageParams.size,
			bookId: param.bookId,
		}
	})

};