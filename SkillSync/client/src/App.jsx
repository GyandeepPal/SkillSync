
import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from 'react-router-dom'

import Navbar from './componant/Navbar'
import Hero from './componant/Hero'
import Feature from './componant/Feature'
import HowItWorks from './componant/HowItWorks'
import Projects from './componant/Projects'
import Footer from './componant/Footer'

import Login from './componant/Login'
import Signup from './componant/Signup'
import Dashboard from './componant/Dashboard'
import Profile from './componant/Profile'

import Explore from './componant/Explore'
import CreateProject from './componant/CreateProject'
import MyProjects from './componant/MyProjects'
import MyTeams from './componant/MyTeams'

import CTA from './componant/CTA'
import Requests from './componant/Requests'
import ProjectDetails from './componant/ProjectDetails'

import { getCurrentUser } from './utils/authStorage'
import About from './componant/About'

import './index.css'

// Home Page
function Home() {
  const [showLogin, setShowLogin] = useState(false)

  return (
    <>
      <Navbar onLoginClick={() => setShowLogin(true)} />

      <Hero />

      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}

      <Feature />
      <HowItWorks />
      <Projects />
      <About />
      {/* <CTA/> */}
      <Footer />
    </>
  )
}

// Protected Route
function ProtectedRoute() {
  const user = getCurrentUser()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

// Login/Signup Route
function PublicRoute({ children }) {
  const user = getCurrentUser()

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        <Route path="/explore" element={<Explore />} />
        <Route path="/project/:id" element={<ProjectDetails />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="/my-projects" element={<MyProjects />} />
          <Route path="/my-teams" element={<MyTeams />} />
          <Route path="/requests" element={<Requests />} />
        </Route>

        {/* Unknown Route */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
