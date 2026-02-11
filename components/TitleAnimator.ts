import type { TitleWord } from "../types"
import { DOMUtils } from "../utils/dom"

export class TitleAnimator {
  private container: HTMLElement
  private words: TitleWord[]

  constructor(container: HTMLElement, words: TitleWord[]) {
    this.container = container
    this.words = words
  }

  animate(): void {
    this.words.forEach((word, index) => {
      setTimeout(() => {
        const wordElement = DOMUtils.createElement<HTMLSpanElement>("span", `title-word word-${index + 1}`, word.text)
        this.container.appendChild(wordElement)
      }, word.delay)
    })
  }
}
