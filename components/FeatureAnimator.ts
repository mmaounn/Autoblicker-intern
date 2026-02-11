import type { Feature, Platform } from "../types"
import { DOMUtils } from "../utils/dom"

export class FeatureAnimator {
  private container: HTMLElement
  private features: Feature[]

  constructor(container: HTMLElement, features: Feature[]) {
    this.container = container
    this.features = features
  }

  animate(): void {
    this.features.forEach((feature, index) => {
      setTimeout(() => {
        const featureBox = this.createFeatureBox(feature)
        this.container.appendChild(featureBox)

        // Trigger slide-in animation
        DOMUtils.animateElement(featureBox, "slide-in", 100)

        // Handle special platform animations
        if (feature.special && feature.platforms) {
          setTimeout(() => {
            this.animatePlatforms(featureBox, feature.platforms!)
          }, 800)
        }
      }, feature.delay)
    })
  }

  private createFeatureBox(feature: Feature): HTMLElement {
    const featureBox = DOMUtils.createElement<HTMLDivElement>("div", "feature-box")

    // Create feature image
    const featureImage = DOMUtils.createElement<HTMLDivElement>("div", "feature-image", feature.icon)

    // Create feature text
    const featureText = DOMUtils.createElement<HTMLDivElement>("div", "feature-text", feature.name)

    featureBox.appendChild(featureImage)
    featureBox.appendChild(featureText)

    // Add platforms if special feature
    if (feature.special && feature.platforms) {
      const platformsContainer = this.createPlatformsContainer(feature.platforms)
      featureBox.appendChild(platformsContainer)
    }

    // Add click handler
    DOMUtils.addClickHandler(featureBox, () => {
      window.open("https://www.autoblicker.com", "_blank")
    })

    return featureBox
  }

  private createPlatformsContainer(platforms: Platform[]): HTMLElement {
    const container = DOMUtils.createElement<HTMLDivElement>("div", "platform-logos")

    platforms.forEach((platform, index) => {
      const platformElement = DOMUtils.createElement<HTMLDivElement>(
        "div",
        `platform-logo logo-${index + 1}`,
        platform.name,
      )
      container.appendChild(platformElement)
    })

    return container
  }

  private animatePlatforms(featureBox: HTMLElement, platforms: Platform[]): void {
    const logoElements = featureBox.querySelectorAll(".platform-logo")

    platforms.forEach((platform, index) => {
      setTimeout(() => {
        logoElements[index]?.classList.add("show-logo")
      }, platform.delay)
    })
  }
}
