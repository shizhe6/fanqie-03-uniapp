// 分类数据
export type CategoryItem = {
  id: number
  name: string
  type: number
  parentId: number
  children?: CategoryItem[]
}
