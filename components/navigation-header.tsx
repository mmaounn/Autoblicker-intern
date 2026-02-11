"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Users } from "lucide-react"
import Image from "next/image"

interface NavigationSubItem {
  id: string
  label: string
}

interface NavigationItem {
  id: string
  label: string
  subItems?: NavigationSubItem[]
}

interface NavigationHeaderProps {
  items: NavigationItem[]
  activeSection: string
  onSectionChange: (sectionId: string) => void
}

export default function NavigationHeader({ items, activeSection, onSectionChange }: NavigationHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const handleItemClick = (itemId: string) => {
    if (items.find((item) => item.id === itemId)?.subItems) {
      // Toggle dropdown
      setOpenDropdown(openDropdown === itemId ? null : itemId)
    } else {
      // Navigate to section
      onSectionChange(itemId)
      setOpenDropdown(null)
      setMobileMenuOpen(false)
    }
  }

  const handleSubItemClick = (subItemId: string) => {
    onSectionChange(subItemId)
    setOpenDropdown(null)
    setMobileMenuOpen(false)
  }

  const isActive = (itemId: string, subItems?: NavigationSubItem[]) => {
    if (subItems) {
      return subItems.some((sub) => sub.id === activeSection)
    }
    return activeSection === itemId
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onSectionChange("overview")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Image src="/autoblicker-logo.svg" alt="Autoblicker Logo" width={32} height={32} className="w-8 h-8" />
            <span className="font-bold text-xl text-slate-900">Autoblicker</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {items.map((item) => (
              <div key={item.id} className="relative">
                <button
                  onClick={() => handleItemClick(item.id)}
                  onMouseEnter={() => item.subItems && setOpenDropdown(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative flex items-center gap-1 ${
                    isActive(item.id, item.subItems)
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                  {item.subItems && <ChevronDown className="w-4 h-4" />}
                  {isActive(item.id, item.subItems) && !item.subItems && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.subItems && openDropdown === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-200 py-2"
                    >
                      {item.subItems.map((subItem) => (
                        <button
                          key={subItem.id}
                          onClick={() => handleSubItemClick(subItem.id)}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                            activeSection === subItem.id
                              ? "bg-blue-50 text-blue-600 font-medium"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>



          {/* Vertrieb Link */}
          <a
            href="/vertrieb"
            className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-200 rounded-lg transition-all"
          >
            <Users className="w-4 h-4" />
            Vertrieb
          </a>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden py-4 space-y-1"
          >
            {items.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive(item.id, item.subItems)
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  {item.subItems && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openDropdown === item.id ? "rotate-180" : ""}`}
                    />
                  )}
                </button>

                {/* Mobile Submenu */}
                {item.subItems && openDropdown === item.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-4 mt-1 space-y-1"
                  >
                    {item.subItems.map((subItem) => (
                      <button
                        key={subItem.id}
                        onClick={() => handleSubItemClick(subItem.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === subItem.id
                            ? "bg-blue-50 text-blue-600 font-medium"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {subItem.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}


            {/* Mobile Vertrieb Link */}
            <div className="pt-3 mt-3 border-t border-slate-200">
              <a
                href="/vertrieb"
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Users className="w-4 h-4" />
                Vertrieb-Dashboard
              </a>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  )
}
