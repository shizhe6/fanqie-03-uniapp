import { UserStatsItem } from "../types/user"
import { http } from "@/utils/http"


/**
 * 获取用户统计数据
 * @returns 
 */
export const getUserStatsAPI = () => {
	return http<UserStatsItem>({
		url: '/fanqie/userStats/getUserStats',
		method: 'GET',
	})
}