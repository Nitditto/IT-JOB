import { useEffect, useState } from 'react'
import { Link } from 'react-router';
import { HeaderMenu } from './HeaderMenu';
import HeaderHoverItem from './HeaderHoverItem';
import HeaderItem from './HeaderItem';
import { useAuth } from '../../context/AuthContext';
import { MegaNav, MobileNav } from './MegaNav';
import { Menu, X, User, Settings } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Header = () => {
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  

  const logoutFunction = () => {
    localStorage.removeItem('token');
    window.location.reload();
    window.location.href = "/";
  }

  return (
    <>
      <header className={`sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-md transition-shadow duration-300 dark:border-slate-800 dark:bg-slate-950/85 ${scrolled ? "shadow-card" : ""}`}>
        <div className="container">
          <div className="flex justify-between items-center h-16">
            {/* Left: Logo + Nav */}
            <div className="flex items-center gap-x-6 self-stretch">
              <Link to="/" className="flex items-center gap-2 group">
                <img src="/assets/images/itjob-horizontal-color.svg" alt="IT.JOB" width="106" height="32" className="h-8 w-auto group-hover:opacity-80 transition-opacity" />
              </Link>

              <MegaNav />
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-x-2">

              {isAuthenticated && !!user ? (
                /* Logged In — User Menu */
                <HeaderHoverItem toHref='#' linkText={user.name}>
                  <HeaderMenu>
                    {/* User Info Header */}
                    <li className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 mx-2 mb-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 dark:bg-slate-700 flex items-center justify-center text-white font-bold text-sm">
                          {user.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-slate-900 dark:text-white">{user.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
                        </div>
                      </div>
                    </li>

                    {user.role == "ROLE_COMPANY" ? (
                      <>
                        <HeaderItem to={`/company/${user.id}`} linkText="Thông tin công ty" />
                        <HeaderItem to='/dashboard/company/job' linkText="Quản lý công việc" />
                      </>
                    ) : user.role == "ROLE_ADMIN" ? (
                      <>
                        <HeaderItem to={`/dashboard/home`} linkText="Admin Dashboard" />
                        <HeaderItem to={`/dashboard/admin/register`} linkText="Cấp tài khoản công ty" />
                      </>
                    ) : (
                      <>
                        <HeaderItem to={`/user/${user.id}`} linkText="Thông tin cá nhân" />
                        <HeaderItem to={`/dashboard/cv`} linkText='Xem CV đã nộp' />
                        <HeaderItem to={`/dashboard/home`} linkText='Dashboard' />
                      </>
                    )}

                    <li className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1 mx-2">
                      <div />
                    </li>
                    <HeaderItem to="/dashboard/setting" linkText='Cài đặt chung' />
                    <HeaderItem to='/' onClick={logoutFunction} linkText="Đăng xuất" />
                  </HeaderMenu>
                </HeaderHoverItem>
              ) : (
                /* Not Logged In */
                <>
                  <Link
                    to="/company-register"
                    className="hidden min-[1536px]:inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    Nhà Tuyển Dụng
                  </Link>
                  <Link
                    to="/register"
                    className="hidden sm:inline-flex items-center px-5 py-2 rounded-full border border-indigo-600 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all text-sm font-semibold"
                  >
                    Đăng ký
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white transition-all text-sm font-semibold"
                  >
                    Đăng nhập
                  </Link>
                </>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-foreground dark:text-white ml-1"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950"
            >
              <nav className="container py-4 space-y-1">
                <MobileNav onNavigate={() => setMobileMenuOpen(false)} />
                {isAuthenticated && user && (
                  <>
                    <div className="border-t border-slate-100 dark:border-slate-800 my-2" />
                    <Link to="/dashboard/home" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                      <User size={18} className="text-indigo-500" /> Dashboard
                    </Link>
                    <Link to="/dashboard/setting" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                      <Settings size={18} className="text-slate-400" /> Cài đặt
                    </Link>
                  </>
                )}
                {!isAuthenticated && (
                  <>
                    <div className="border-t border-slate-100 dark:border-slate-800 my-2" />
                    <div className="flex gap-3 px-4 pt-2">
                      <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="flex-1 text-center py-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors">
                        Đăng ký
                      </Link>
                      <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex-1 text-center py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors">
                        Đăng nhập
                      </Link>
                    </div>
                  </>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
