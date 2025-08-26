'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FaHome, FaServicestack, FaInfoCircle, FaEnvelope, FaSignOutAlt } from 'react-icons/fa';
import { BiChevronDown } from 'react-icons/bi';
import logo from '@/Assets/Home/KG-logo.png';

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? '' : menu);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  const isActive = (path) => pathname === path;

  return (
    <div className="w-64 lg:w-64 md:w-20 min-h-screen bg-slate-800/65 backdrop-blur-xl shadow-2xl shadow-cyan-400/20 border-r-2 border-slate-700/60 rounded-tr-2xl rounded-br-2xl p-4 flex flex-col relative z-10 overflow-hidden">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-full mx-auto rounded-xl p-1.5 ">
          <Image src={logo} alt="Logo" width={90} height={90} className="rounded-lg" />
        </div>
      </div>

      <div className="flex-1 space-y-2">
        <div>
          <button
            onClick={() => toggleMenu('home')}
            className={`w-full flex items-center gap-3 px-3 py-3 text-gray-300 font-medium rounded-2xl mb-1.5 cursor-pointer transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${openMenu === 'home' ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}
          >
            <FaHome className="text-xl" />
            <span className="md:hidden lg:inline">Home</span>
            <BiChevronDown className={`ml-auto transition-transform duration-300 md:hidden lg:inline ${openMenu === 'home' ? 'rotate-180' : ''}`} />
          </button>
          {openMenu === 'home' && (
            <div className="pl-7 space-y-1.5 mb-2.5 animate-in slide-in-from-top-2 duration-300 overflow-hidden">
              {[
                { href: '/admin/dashboard/hero-video', label: 'Hero Video' },
                { href: '/admin/dashboard/our-service', label: 'Our Service' },
                { href: '/admin/dashboard/testimonials', label: 'Testimonials' },
                { href: '/admin/dashboard/client-story-video', label: 'Client Story Video' },
                { href: '/admin/dashboard/add-blog', label: 'Add Blog' }
              ].map(({ href, label }) => (
                <Link key={href} href={href} className={`block text-gray-400 py-2 px-3 rounded-2xl transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${isActive(href) ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}>
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleMenu('services')}
            className={`w-full flex items-center gap-3 px-3 py-3 text-gray-300 font-medium rounded-2xl mb-1.5 cursor-pointer transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${openMenu === 'services' ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}
          >
            <FaServicestack className="text-xl" />
            <span className="md:hidden lg:inline">Services</span>
            <BiChevronDown className={`ml-auto transition-transform duration-300 md:hidden lg:inline ${openMenu === 'services' ? 'rotate-180' : ''}`} />
          </button>
          {openMenu === 'services' && (
            <div className="pl-7 space-y-1.5 mb-2.5 animate-in slide-in-from-top-2 duration-300 overflow-hidden">
              {[
                { href: '/admin/dashboard/photographyimg', label: 'Photography' },
                { href: '/admin/dashboard/cinematographyimg', label: 'Cinematography' }
              ].map(({ href, label }) => (
                <Link key={href} href={href} className={`block text-gray-400 py-2 px-3 rounded-2xl transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${isActive(href) ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}>
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleMenu('gallery')}
            className={`w-full flex items-center gap-3 px-3 py-3 text-gray-300 font-medium rounded-2xl mb-1.5 cursor-pointer transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${openMenu === 'gallery' ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}
          >
            <FaServicestack className="text-xl" />
            <span className="md:hidden lg:inline">Gallery</span>
            <BiChevronDown className={`ml-auto transition-transform duration-300 md:hidden lg:inline ${openMenu === 'gallery' ? 'rotate-180' : ''}`} />
          </button>
          {openMenu === 'gallery' && (
            <div className="pl-7 space-y-1.5 mb-2.5 animate-in slide-in-from-top-2 duration-300 overflow-hidden">
              {[
                { href: '/admin/dashboard/gallery/self_initiated_stories', label: 'SELF INITIATED STORIES' },
                { href: '/admin/dashboard/gallery/wedding', label: 'WEDDING' },
                { href: '/admin/dashboard/gallery/revel_rhythm', label: 'REVEL & RHYTHM' },
                { href: '/admin/dashboard/gallery/food', label: 'FOOD' },
                { href: '/admin/dashboard/gallery/brand_in_frame', label: 'BRAND IN FRAME' },
                { href: '/admin/dashboard/gallery/frame_worthy', label: 'FRAME WORTHY' }
              ].map(({ href, label }) => (
                <Link key={href} href={href} className={`block text-gray-400 py-2 px-3 rounded-2xl transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 text-sm ${isActive(href) ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}>
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link href="/admin/dashboard/about-us" className={`flex items-center gap-3 px-3 py-3 text-gray-300 font-medium rounded-2xl mb-1.5 cursor-pointer transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${isActive('/admin/dashboard/about-us') ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}>
          <FaInfoCircle className="text-xl" />
          <span className="md:hidden lg:inline">About Us</span>
        </Link>

        <Link href="/admin/dashboard/contact-messages" className={`flex items-center gap-3 px-3 py-3 text-gray-300 font-medium rounded-2xl mb-1.5 cursor-pointer transition-all duration-300 hover:bg-slate-700 hover:text-white hover:shadow-lg hover:shadow-cyan-400/30 ${isActive('/admin/dashboard/contact-messages') ? 'bg-slate-700 text-white shadow-lg shadow-cyan-400/30' : ''}`}>
          <FaEnvelope className="text-xl" />
          <span className="md:hidden lg:inline">Contact Messages</span>
        </Link>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-3 text-red-400 font-medium rounded-2xl cursor-pointer transition-all duration-300 hover:bg-red-500/20 hover:text-white bg-red-500/10 mt-auto"
      >
        <FaSignOutAlt className="text-xl" />
        <span className="md:hidden lg:inline">Logout</span>
      </button>
    </div>
  );
}