export const CSS_STYLES = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
  padding: 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.title-container {
  background: #2563eb;
  color: white;
  padding: 30px 40px;
  border-radius: 15px;
  margin: 40px auto;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
  text-align: center;
  max-width: 800px;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}

.title-word {
  font-size: 2.5rem;
  font-weight: bold;
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
  margin-right: 15px;
  animation: slideInWord 0.8s ease-out forwards;
}

@keyframes slideInWord {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.main-container {
  width: 70%;
  max-width: 1200px;
  margin: 0 auto;
  border: 3px solid #2563eb;
  border-radius: 20px;
  background: white;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.header-section {
  background: #f8fafc;
  padding: 20px;
  text-align: center;
  border-bottom: 2px solid #e2e8f0;
}

.header-section h2 {
  color: #2563eb;
  font-size: 1.8rem;
  font-weight: bold;
}

.features-section {
  padding: 30px;
  display: grid;
  /* Adjusted grid to handle larger items */
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 20px;
  min-height: 600px;
}

.feature-box {
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transform: translateX(100%);
  opacity: 0;
  transition: all 0.8s ease-out;
  cursor: pointer;
}

.feature-box:hover {
  transform: translateX(0) translateY(-5px);
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.15);
  border-color: #2563eb;
}

.feature-image {
  /* Doubled size again */
  width: 320px;
  height: 320px;
  background: #2563eb;
  border-radius: 50%;
  margin: 0 auto 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 8rem;
  font-weight: bold;
}

.feature-text {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e293b;
  margin-top: 10px;
}

.platform-logos {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
  flex-wrap: wrap;
}

.platform-logo {
  background: #f1f5f9;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 0.9rem;
  color: #64748b;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.slide-in {
  transform: translateX(0) !important;
  opacity: 1 !important;
}

.show-logo {
  opacity: 1 !important;
}

@media (max-width: 768px) {
  .main-container {
    width: 95%;
  }
  
  .title-word {
    font-size: 1.8rem;
    margin-right: 8px;
  }
  
  .features-section {
    grid-template-columns: 1fr;
  }

  .feature-image {
    width: 240px;
    height: 240px;
    font-size: 6rem;
  }
}
`
