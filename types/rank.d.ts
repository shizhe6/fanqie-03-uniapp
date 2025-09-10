import { BookItem } from './book'



/**
 * 排行榜列表项
 */
export type RankListItem = {
  title: string
  books: BookItem[]
}

export type SearchParams = {
  parentRankId: number
  rankId: number
}
export type RankItem = {
  id: number
  name: string
  code: string
  type: number
  parentId: number
  children: RankItem[]
}