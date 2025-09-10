export type ReviewItem = {
  id?: number
  bookId: number
  commentContent: string
  wordCount: number
  score: number
  remark?: string
  likeCount?: number
  dislikeCount?: number
  userName?: string
  userAvatar?: string
  createTime?: string
}


export type SearchParam = {
  bookId: number
}
