export type BookMarkItem = {
	id : number
	title : string
	page : number
}

export type ChapterNodesItem = {
	type ?: string
	text ?: string
	name ?: string
}

// 章节
export type ChapterItem = {
	id : number
	bookId : number
	bookName : string
	chapterName : string
	chapterOrder : number
	wordCount : number
	content : string
}

// 阅读章节历史
export type ReadChapterItem = {
	id : number
	bookId : number
	bookName : string
	chapterName : string
	chapterIndex : number
}


export type BookItem = {
	id : number
	// 排名
	rank ?: number
	// 名称
	name ?: string
	// 作者
	author ?: string
	// 热度
	popularity ?: string
	// 评分
	score ?: number

	// 评分人数
	scoreNum ?: number
	// 简介
	description ?: string
	// 图片
	image ?: string
	//单一标签
	tagOne ?: string
	// 标签列表
	tagList ?: string[]
	//状态
	status ?: number
	//热度值
	hot : number
	// 未读章节
	unreadChapter ?: number
	// 最新章节
	latestChapter ?: string
	// 总章节数
	totalChapters ?: number
	// 更新时间
	lastUpdate ?: string
	// 当前章节名称
	currentChapterName ?: string
	// 字数
	wordCount : number
	//用户头像
	userAvatar ?: string
}

// 段落数据
interface ParagraphItem {
	id : number
	chapterId : number
	chapterName : string
	paragraphOrder : number
	paragraphContent : string
	wordCount : number
	charts : any[]
}

export type ChartItem = {
	id : number
	userName : string
	content : string
	time : string
	likeCount : number
	unLikeCount : number
	isLike : boolean
}