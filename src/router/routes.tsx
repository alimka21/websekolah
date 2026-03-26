import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

// Public Pages
import Home from '../pages/public/Home';
import Profile from '../pages/public/Profile';
import Blog from '../pages/public/Blog';
import BlogDetail from '../pages/public/BlogDetail';
import Teachers from '../pages/public/Teachers';
import TeacherDetail from '../pages/public/TeacherDetail';
import Gallery from '../pages/public/Gallery';
import Announcements from '../pages/public/Announcements';
import Contact from '../pages/public/Contact';
import Prestasi from '../pages/public/Prestasi';
import HeadmasterWelcome from '../pages/public/HeadmasterWelcome';
import PageView from '../pages/public/PageView';
import AllDocuments from '../pages/public/AllDocuments';

// Admin Pages
import AdminLogin from '../pages/admin/Login';
import AdminDashboard from '../pages/admin/Dashboard';
import AdminSettings from '../pages/admin/Settings';
import TestimonialsAdmin from '../pages/admin/TestimonialsAdmin';
import NavbarAdmin from '../pages/admin/NavbarAdmin';
import DisplaySettings from '../pages/admin/DisplaySettings';
import UsersAdmin from '../pages/admin/Users';
import AgendaAdmin from '../pages/admin/Agenda';
import BlogAdmin from '../pages/admin/Blog';
import BlogEditor from '../pages/admin/BlogEditor';
import TeachersAdmin from '../pages/admin/Teachers';
import TeacherEditor from '../pages/admin/TeacherEditor';
import AchievementsAdmin from '../pages/admin/Achievements';
import GalleryAdmin from '../pages/admin/Gallery';
import PagesAdmin from '../pages/admin/PagesAdmin';
import PageEditor from '../pages/admin/PageEditor';
import MessagesAdmin from '../pages/admin/MessagesAdmin';
import SchoolsAdmin from '../pages/admin/SchoolsAdmin';
import DocumentsAdmin from '../pages/admin/DocumentsAdmin';

// Layouts
import AdminLayout from '../components/layout/AdminLayout';
import PublicLayout from '../components/layout/PublicLayout';

import RootLayout from '../components/layout/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <PublicLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: 'profile', element: <Profile /> },
          { path: 'sambutan-kepala-sekolah', element: <HeadmasterWelcome /> },
          { path: 'blog', element: <Blog /> },
          { path: 'blog/:id', element: <BlogDetail /> },
          { path: 'teachers', element: <Teachers /> },
          { path: 'teachers/:id', element: <TeacherDetail /> },
          { path: 'prestasi', element: <Prestasi /> },
          { path: 'gallery', element: <Gallery /> },
          { path: 'announcements', element: <Announcements /> },
          { path: 'contact', element: <Contact /> },
          { path: 'documents', element: <AllDocuments /> },
          { path: 'page/:slug', element: <PageView /> },
        ],
      },
      {
        path: '/admin',
        children: [
          { path: 'login', element: <AdminLogin /> },
          {
            path: '',
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboard /> },
              { path: 'dashboard', element: <AdminDashboard /> },
              { path: 'users', element: <UsersAdmin /> },
              { path: 'agenda', element: <AgendaAdmin /> },
              { path: 'blog', element: <BlogAdmin /> },
              { path: 'blog/create', element: <BlogEditor /> },
              { path: 'blog/edit/:id', element: <BlogEditor /> },
              { path: 'teachers', element: <TeachersAdmin /> },
              { path: 'teachers/create', element: <TeacherEditor /> },
              { path: 'teachers/edit/:id', element: <TeacherEditor /> },
              { path: 'prestasi', element: <AchievementsAdmin /> },
              { path: 'gallery', element: <GalleryAdmin /> },
              { path: 'testimonials', element: <TestimonialsAdmin /> },
              { path: 'navbar', element: <NavbarAdmin /> },
              { path: 'pages', element: <PagesAdmin /> },
              { path: 'pages/create', element: <PageEditor /> },
              { path: 'pages/edit/:id', element: <PageEditor /> },
              { path: 'messages', element: <MessagesAdmin /> },
              { path: 'documents', element: <DocumentsAdmin /> },
              { path: 'settings', element: <AdminSettings /> },
              { path: 'display', element: <DisplaySettings /> },
              { path: 'schools', element: <SchoolsAdmin /> },
            ],
          },
        ],
      },
    ],
  },
]);

