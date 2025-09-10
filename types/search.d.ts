import { BookItem } from "./book"

// 搜索历史
export type SearchHistoryItem = {
  id: number
  content: string
}

// 热门榜单
export type HotItem = {
  id: number
  name: string
  code: string
  books: BookItem[]
}


// 类型查询参数
export type CategorySearchParams = {
  name: string
  tagList: number[]
  wordCount: number
  status: number
  type: number
}
export type SearchParams = {
  bookId?: number
  bookName?: string
}