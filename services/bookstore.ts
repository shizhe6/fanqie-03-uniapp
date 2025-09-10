import { BookItem } from '../types/book'
import { PageParams, PageResult } from '../types/global'
import { http } from '@/utils/http'


/**
 *  查询推荐搜索框的值
 */
export const querySearchRecommendAPI = () : string[] => {
	return ['重生之我在ktv当少爷', '天榜', '人在现实，横推主天', '诸天万界之主']
}


/**
 * 分页查询推荐列表
 * @param sourceType 来源类型： 推荐  经典  知识
 * @returns 推荐列表
 *
 */
export const pageRecommendsAPI = (
	sourceType : string,
	pageParams : PageParams
) => {
	return http<PageResult<BookItem[]>>({
		url: '/fanqie/books/page',
		method: 'GET',
		data: {
			current: pageParams.current,
			size: pageParams.size,
		}
	})
}