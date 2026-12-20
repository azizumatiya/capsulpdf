import { useState, useEffect } from 'react';

import {
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom';

import {
  motion,
  AnimatePresence
} from 'framer-motion';

import {
  FiMenu,
  FiX,
  FiGrid,
  FiChevronDown,
  FiLayers,
  FiScissors,
  FiTrash2,
  FiDownload,
  FiImage,
  FiFileText,
  FiRotateCw,
  FiLock,
  FiUnlock,
  FiType
} from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';

const toolCategories = [

  {
    title: 'ORGANIZE PDF',
    tools: [
      {
        label: 'Merge PDF',
        href: '/merge-pdf',
        icon: <FiLayers />
      },
      {
        label: 'Split PDF',
        href: '/split-pdf',
        icon: <FiScissors />
      },
      {
        label: 'Remove Pages',
        href: '/remove-pdf-pages',
        icon: <FiTrash2 />
      },
      {
        label: 'Extract Pages',
        href: '/extract-pdf',
        icon: <FiDownload />
      },
      {
        label: 'Organize PDF',
        href: '/organize-pdf',
        icon: <FiGrid />
      }
    ]
  },

  {
    title: 'CONVERT TO PDF',
    tools: [
     
      {
        label: 'HTML to PDF',
        href: '/html-to-pdf',
        icon: <FiType />
      },
    {
      label: 'JPG to PDF',
      href: '/jpg-to-pdf',
      icon: <FiImage />
    },

    {
      label: 'WORD to PDF',
      href: '/word-to-pdf',
      icon: <FiFileText />
    },

    {
      label: 'POWERPOINT to PDF',
      href: '/ppt-to-pdf',
      icon: <FiFileText />
    },

    {
      label: 'EXCEL to PDF',
      href: '/excel-to-pdf',
      icon: <FiFileText />
    },

    {
      label: 'HTML to PDF',
      href: '/html-to-pdf',
      icon: <FiType />
    },

    {
      label: 'TXT to PDF',
      href: '/text-to-pdf',
      icon: <FiType />
    },

    {
      label: 'RTF to PDF',
      href: '/rtf-to-pdf',
      icon: <FiFileText />
    },

    {
      label: 'ODT to PDF',
      href: '/odt-to-pdf',
      icon: <FiFileText />
    }

    ]
  },

  {
    title: 'CONVERT FROM PDF',
    tools: [
      {
        label: 'PDF to JPG',
        href: '/pdf-to-jpg',
        icon: <FiImage />
      },
      {
        label: 'PDF to WORD',
        href: '/pdf-to-word',
        icon: <FiFileText />
      },
      {
        label: 'PDF to EXCEL',
        href: '/pdf-to-excel',
        icon: <FiFileText />
      },
      {
        label: 'PDF to PPT',
        href: '/pdf-to-ppt',
        icon: <FiFileText />
      }
    ]
  },

  {
    title: 'EDIT PDF',
    tools: [
      {
        label: 'Rotate PDF',
        href: '/rotate-pdf',
        icon: <FiRotateCw />
      },
      {
        label: 'Watermark PDF',
        href: '/watermark-pdf',
        icon: <FiType />
      }
    ]
  },

  {
    title: 'PDF SECURITY',
    tools: [
      {
        label: 'Unlock PDF',
        href: '/unlock-pdf',
        icon: <FiUnlock />
      },
      {
        label: 'Protect PDF',
        href: '/protect-pdf',
        icon: <FiLock />
      }
    ]
  }

];

export default function Navbar() {

  const [scrolled, setScrolled] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [toolsOpen, setToolsOpen] =
    useState(false);

  const { user, signOut } =
    useAuth();

  const location =
    useLocation();

  const navigate =
    useNavigate();

  useEffect(() => {

    const handler = () =>
      setScrolled(
        window.scrollY > 20
      );

    window.addEventListener(
      'scroll',
      handler
    );

    return () =>
      window.removeEventListener(
        'scroll',
        handler
      );

  }, []);

  useEffect(() => {

    setMobileOpen(false);

    setToolsOpen(false);

  }, [location]);

  const handleSignOut =
    async () => {

      await signOut();

      navigate('/');
    };

  return (

    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-sm border-b border-gray-100'
          : 'bg-white/90 backdrop-blur-md'
      }`}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-2"
          >

            <div className="w-9 h-9 rounded-xl bg-red-500 flex items-center justify-center text-white font-bold">
              CP
            </div>

            <span className="text-xl font-black text-gray-900">
              CAPSULE
              <span className="text-red-500">
                PDF
              </span>
            </span>

          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-2">

            {/* ALL TOOLS */}
            <div
              className="relative"
              onMouseEnter={() =>
                setToolsOpen(true)
              }
              onMouseLeave={() =>
                setToolsOpen(false)
              }
            >

              <button
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-all"
              >

                <FiGrid className="w-4 h-4" />

                All Tools

                <FiChevronDown
                  className={`w-4 h-4 transition-transform ${
                    toolsOpen
                      ? 'rotate-180'
                      : ''
                  }`}
                />

              </button>

              <AnimatePresence>

                {toolsOpen && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: 10
                    }}
                    transition={{
                      duration: 0.2
                    }}
                    className="fixed left-[10%] -translate-x-1/2 top-full mt-4 w-[1300px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-8"
                  >

                    <div className="grid grid-cols-5 gap-10">

                      {toolCategories.map(
                        (
                          category
                        ) => (

                          <div
                            key={
                              category.title
                            }
                          >

                            <h3 className="text-sm font-black text-gray-500 mb-5 uppercase tracking-wide">

                              {
                                category.title
                              }

                            </h3>

                            <div className="space-y-4">

                              {category.tools.map(
                                (
                                  tool
                                ) => (

                                  <Link
                                    key={
                                      tool.href
                                    }
                                    to={
                                      tool.href
                                    }
                                    className="flex items-center gap-3 text-gray-800 hover:text-red-500 transition-colors group"
                                  >

                                    <div className="w-9 h-9 rounded-xl bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-100 transition-all">

                                      {
                                        tool.icon
                                      }

                                    </div>

                                    <span className="font-medium text-[15px]">
                                      {
                                        tool.label
                                      }
                                    </span>

                                  </Link>

                                )
                              )}

                            </div>

                          </div>

                        )
                      )}

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

            <Link
              to="/pdf-to-word"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-all"
            >
              PDF TO WORD
            </Link>

            <Link
              to="/pricing"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-all"
            >
              Pricing
            </Link>

            <Link
              to="/about"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-all"
            >
              About
            </Link>

          </nav>

          {/* AUTH */}
          <div className="hidden lg:flex items-center gap-3">

            {user ? (

              <>

                <Link
                  to="/dashboard"
                  className="px-4 py-2 text-sm font-semibold text-gray-700"
                >
                  Dashboard
                </Link>

                <button
                  onClick={
                    handleSignOut
                  }
                  className="px-4 py-2 text-sm font-semibold text-gray-500"
                >
                  Sign out
                </button>

              </>

            ) : (

              <>

                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-gray-700"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all shadow-lg"
                >
                  Get Started
                </Link>

              </>

            )}

          </div>

          {/* MOBILE MENU */}
          <button
            onClick={() =>
              setMobileOpen(
                !mobileOpen
              )
            }
            className="lg:hidden p-2 rounded-lg"
          >

            {mobileOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}

          </button>

        </div>

      </div>

    </header>
  );
}