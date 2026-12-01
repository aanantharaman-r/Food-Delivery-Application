import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  Search, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  LogOut, 
  Clock,
  UtensilsCrossed,
  Sparkles,
  Home,
  BookOpen,
  Smartphone,
  PhoneCall
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export const Navbar = ({ onTriggerLoading }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { cartCount } = useCart()
  const { isLoggedIn, user, logout } = useAuth()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`)
      setSearchVal('')
      setSearchOpen(false)
      setMobileMenuOpen(false)
    }
  }

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    if (id === 'home' || id === 'hero-banner') {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 100)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleHomeClick = (e) => {
    setMobileMenuOpen(false)
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-20">
          
          {/* Logo - Foodie. */}
          <Link to="/" onClick={handleHomeClick} className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#ff4c24] to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform ring-2 ring-orange-500/10">
              <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </div>
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#ff4c24] font-sans">
              Foodie<span className="text-[#ff4c24]">.</span>
            </span>
          </Link>

          {/* Desktop Nav Links: Modern Pill Floating Bar with Micro-interactions */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1 lg:p-1.5 bg-slate-100/90 backdrop-blur-md rounded-full border border-slate-200/90 shadow-sm transition-all shrink-0">
            <button 
              onClick={() => scrollToSection('home')} 
              className={`flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
                location.pathname === '/' 
                  ? 'bg-white text-[#ff4c24] shadow-md shadow-orange-500/10 scale-102 ring-1 ring-slate-200/50' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Home className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span>Home</span>
            </button>
            <button 
              onClick={() => scrollToSection('explore-menu')} 
              className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full text-slate-600 hover:text-[#ff4c24] hover:bg-white hover:shadow-sm transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span>Menu</span>
            </button>
            <button 
              onClick={() => scrollToSection('download-app')} 
              className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full text-slate-600 hover:text-[#ff4c24] hover:bg-white hover:shadow-sm transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <Smartphone className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span>App</span>
            </button>
            <button 
              onClick={() => scrollToSection('contact-us')} 
              className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full text-slate-600 hover:text-[#ff4c24] hover:bg-white hover:shadow-sm transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span>Contact</span>
            </button>
          </nav>

          {/* Right Action Icons & Sign In Button */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 shrink-0">
            
            {/* Search Icon / Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form
                  onSubmit={handleSearchSubmit}
                  className="fixed sm:static inset-x-0 top-0 h-20 sm:h-auto bg-white sm:bg-transparent px-4 sm:px-0 flex items-center z-50 border-b sm:border-b-0 border-slate-100"
                >
                  <div className="relative w-full sm:w-48 lg:w-64">
                    <input
                      type="text"
                      autoFocus
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      placeholder="Search dishes..."
                      className="w-full py-2 sm:py-1.5 pl-4 sm:pl-3 pr-9 text-sm border border-slate-300 rounded-full outline-none focus:border-[#ff4c24] bg-white"
                    />
                    <button 
                      type="button" 
                      onClick={() => setSearchOpen(false)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                      aria-label="Close search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="text-slate-700 hover:text-[#ff4c24] transition-colors p-1 cursor-pointer"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5 stroke-[2.2]" />
                </button>
              )}
            </div>

            {/* Quick Demo Replay Trigger for the Loading Animation */}
            {onTriggerLoading && (
              <button
                onClick={onTriggerLoading}
                title="Preview Loading Screen"
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-full border border-orange-200 transition-all cursor-pointer shadow-xs active:scale-95 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Preview Loader</span>
              </button>
            )}

            {/* Cart Icon with notification dot */}
            <Link
              to="/cart"
              className="relative text-slate-700 hover:text-[#ff4c24] transition-colors p-1 cursor-pointer"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#ff4c24] rounded-full ring-2 ring-white" />
              )}
            </Link>

            {/* Sign In button or Profile Avatar */}
            {isLoggedIn && user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name || 'User'}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-[#ff4c24]"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs ring-2 ring-[#ff4c24]">
                      {user.name ? user.name[0].toUpperCase() : 'U'}
                    </div>
                  )}
                </button>

                {profileDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50"
                    onMouseLeave={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name || 'Account'}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email || ''}</p>
                    </div>
                    
                    <Link
                      to="/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                    >
                      <User className="w-3.5 h-3.5" />
                      Manage Profile
                    </Link>

                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-orange-600 hover:bg-orange-50 bg-orange-50/50"
                      >
                        <UtensilsCrossed className="w-3.5 h-3.5 text-orange-600" />
                        Admin Panel
                      </Link>
                    )}

                    <Link
                      to="/my-orders"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      Orders
                    </Link>
                    
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          logout()
                          setProfileDropdownOpen(false)
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 text-left"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center px-4 lg:px-6 py-2 rounded-full border border-slate-400/80 hover:border-[#ff4c24] text-slate-700 hover:text-[#ff4c24] text-xs lg:text-sm font-medium transition-all duration-200 whitespace-nowrap"
              >
                sign in
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-slate-700 md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 space-y-3 animate-in fade-in">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#ff4c24]"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('explore-menu')}
                className="text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#ff4c24]"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('download-app')}
                className="text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#ff4c24]"
              >
                Mobile App
              </button>
              <button
                onClick={() => scrollToSection('contact-us')}
                className="text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#ff4c24]"
              >
                Contact Us
              </button>
              
              {isLoggedIn && user?.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-left px-3 py-2 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded-xl"
                >
                  Admin Panel
                </Link>
              )}

              {!isLoggedIn && (
                <div className="pt-2 px-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center py-2 px-4 rounded-full border border-[#ff4c24] text-[#ff4c24] text-sm font-medium"
                  >
                    Sign In
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </header>
  )
}

export default Navbar