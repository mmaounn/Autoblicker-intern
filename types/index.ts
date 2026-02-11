export interface Feature {
  id: string
  name: string
  icon: string
  delay: number
  special?: boolean
  platforms?: Platform[]
}

export interface Platform {
  name: string
  url: string
  delay: number
}

export interface TitleWord {
  text: string
  delay: number
}

export interface AnimationConfig {
  titleWords: TitleWord[]
  features: Feature[]
  baseDelay: number
  featureSlideDelay: number
}
