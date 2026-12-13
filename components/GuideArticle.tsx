import type { ComponentProps } from 'react'
import AttractionArticle from './AttractionArticle'

export default function GuideArticle(props: ComponentProps<typeof AttractionArticle>) {
  return <AttractionArticle {...props} guide />
}
