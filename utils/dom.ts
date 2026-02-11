export class DOMUtils {
  static createElement<T extends HTMLElement>(tag: string, className?: string, textContent?: string): T {
    const element = document.createElement(tag) as T
    if (className) element.className = className
    if (textContent) element.textContent = textContent
    return element
  }

  static setStyles(element: HTMLElement, styles: Partial<CSSStyleDeclaration>): void {
    Object.assign(element.style, styles)
  }

  static addClickHandler(element: HTMLElement, handler: () => void): void {
    element.addEventListener("click", handler)
  }

  static animateElement(element: HTMLElement, className: string, delay = 0): void {
    setTimeout(() => {
      element.classList.add(className)
    }, delay)
  }
}
