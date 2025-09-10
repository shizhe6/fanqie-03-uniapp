import CommonBookRecommend from '@/components/ZfCommonBookRecommend.vue'
import CommonBooks from '@/components/ZfBooks.vue'

declare module 'vue' {
  export interface GlobalComponents {
    CommonBookRecommend: typeof CommonBookRecommend
    CommonBooks: typeof CommonBooks
  }
}

// 组件实例类型
export type CommonBookRecommendInstance = InstanceType<typeof CommonBookRecommend>
export type CommonBooksInstance = InstanceType<typeof CommonBooks>
