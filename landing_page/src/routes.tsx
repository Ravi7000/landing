import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

// Lazy-loaded pages (dynamic import for code-splitting)
const LandingPage = React.lazy(() => import('./pages/public/LandingPage').then((m) => ({ default: m.LandingPage })))
const LoginPage = React.lazy(() => import('./pages/public/LoginPage').then((m) => ({ default: m.LoginPage })))
const ContactPage = React.lazy(() => import('./pages/public/ContactPage').then((m) => ({ default: m.ContactPage })))
const FAQPage = React.lazy(() => import('./pages/public/FAQPage').then((m) => ({ default: m.FAQPage })))
const PricingPage = React.lazy(() => import('./pages/public/PricingPage').then((m) => ({ default: m.PricingPage })))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/faq',
    element: <FAQPage />,
  },
  {
    path: '/pricing',
    element: <PricingPage />,
  },
  {
    path: '*',
    element: <Navigate replace to="/" />,
  },
])
