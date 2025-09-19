export type ReviewItem = {
	id ?: number
	bookId : number
	commentContent : string
	score : number
	remark ?: string
	likeCount ?: number
	dislikeCount ?: number
	userName ?: string
	userAvatar ?: string
	createTime ?: string
}


export type SearchParam = {
	reviewId : number
	parentId : number
}


/** 小说数据模型接口 */
export type NovelReviewsEntity = {
	id : number
	bookName : string
	bookImage : string
	author : string
	category : string
	tags : string[]
	commentContent : number
}

// 回复
export type ReplyItem = {
	id ?: number
	reviewId ?: number
	userId ?: number
	userImage ?: string
	userName ?: string
	location ?: string
	createTime ?: string
	bookImage ?: string
	parentId ?: number
	replyToUserId ?: number
	replyToUserName ?: string
	content ?: string
	likeCount ?: number
	dislikeCount ?: number
	hasReply ?: boolean
	replyCount ?: number
	isLiked ?: boolean
	isDisliked ?: boolean
}