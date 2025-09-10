
export type AuthorItem = {
	id : number
	name : string
	avatar : string
	bookCount : number
	fansCount : number
	likeCount : number
}

export type AuthorFanItem = {
	id : number
	authorId : number
	authorName : string
	authorAvatar : string
	userId : number
	userName : string
	userAvatar : string
}