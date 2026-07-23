import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login'
import SignupOTP from './components/SignupOTP'
import Register from './components/Register'
import ForgotPasswordOtp from './components/ForgotPasswordOtp'
import ForgotPassword from './components/ForgotPassword'
import Home from './components/Home'
import Layout from './components/Layout'
import About from './components/About'
import Contact from './components/Contact'
import CreateBlog from './components/CreateBlog'
import Wishlist from './components/Wishlist';
import Profile from './components/Profile';
import { ProtectedRoute, PublicRoute } from './components/AuthRoutes';


const App = () => {
  return (
    <Router>
      <div>
        <Routes>

          <Route element={<PublicRoute />}>
            <Route path="/" element={<Login />} />
            <Route path="/SignupOTP" element={<SignupOTP />} />
            <Route path="/Register" element={<Register />} />
            <Route path="/ForgotPasswordOtp" element={<ForgotPasswordOtp />} />
            <Route path="/ForgotPassword" element={<ForgotPassword />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/Home" element={<Home />} />
              <Route path="/About" element={<About />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/createblog" element={<CreateBlog />} />
              <Route path="/Wishlist" element={<Wishlist />} />
              <Route path="/Profile" element={<Profile />} />
            </Route>
          </Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App




