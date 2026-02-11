import { animationConfig } from "./config/animations"
import { TitleAnimator } from "./components/TitleAnimator"
import { FeatureAnimator } from "./components/FeatureAnimator"
import { DOMUtils } from "./utils/dom"
import { CSS_STYLES } from "./styles/styles"

class AutoblickerLandingPage {
  private titleAnimator: TitleAnimator | null = null
  private featureAnimator: FeatureAnimator | null = null

  constructor() {
    this.init()
  }

  private init(): void {
    this.injectStyles()
    this.createPageStructure()
    this.initializeAnimators()
    this.startAnimations()
  }

  private injectStyles(): void {
    const styleElement = DOMUtils.createElement<HTMLStyleElement>("style")
    styleElement.textContent = CSS_STYLES
    document.head.appendChild(styleElement)
  }

  private createPageStructure(): void {
    // Clear body
    document.body.innerHTML = ""

    // Create main container
    const container = DOMUtils.createElement<HTMLDivElement>("div", "container")

    // Create title container
    const titleContainer = DOMUtils.createElement<HTMLDivElement>("div", "title-container")
    titleContainer.id = "animated-title"

    // Create main container
    const mainContainer = DOMUtils.createElement<HTMLDivElement>("div", "main-container")

    // Create header section
    const headerSection = DOMUtils.createElement<HTMLDivElement>("div", "header-section")
    const headerTitle = DOMUtils.createElement<HTMLHeadingElement>("h2", "", "Funktionen & Features")
    headerSection.appendChild(headerTitle)

    // Create features section
    const featuresSection = DOMUtils.createElement<HTMLDivElement>("div", "features-section")
    featuresSection.id = "features-container"

    // Assemble structure
    mainContainer.appendChild(headerSection)
    mainContainer.appendChild(featuresSection)
    container.appendChild(titleContainer)
    container.appendChild(mainContainer)
    document.body.appendChild(container)
  }

  private initializeAnimators(): void {
    const titleContainer = document.getElementById("animated-title")
    const featuresContainer = document.getElementById("features-container")

    if (titleContainer && featuresContainer) {
      this.titleAnimator = new TitleAnimator(titleContainer, animationConfig.titleWords)
      this.featureAnimator = new FeatureAnimator(featuresContainer, animationConfig.features)
    }
  }

  private startAnimations(): void {
    // Start title animation immediately
    this.titleAnimator?.animate()

    // Start feature animations
    this.featureAnimator?.animate()
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new AutoblickerLandingPage()
})

// Fallback for immediate execution
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    new AutoblickerLandingPage()
  })
} else {
  new AutoblickerLandingPage()
}
