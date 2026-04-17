import React, { useState } from 'react'
import '../styles/Login.css'
import { loginUser } from '../api/api'
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const [activeTab, setActiveTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault()
    setError('');

    try {

      await loginUser(email,password)
      navigate('/portfolio');

      
    } catch (err) {
     setError(err.response?.data?.message || 'Login failed. Try again.');
      
    }
    
    
  }

  return (
    <div className='login-container'>
      <div className='login-card'>
        {/* Header */}
        <div className='login-header'>
          <div className='avatar-icon'>
            <svg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
              <circle cx='16' cy='16' r='14' fill='#E8E4F3' />
              <circle cx='16' cy='12' r='4' fill='#9B8AC4' />
              <path d='M8 24C8 20.134 11.582 17 16 17C20.418 17 24 20.134 24 24' fill='#9B8AC4' />
            </svg>
          </div>
          <h1 className='login-title'>Log in to your account</h1>
          <p className='login-subtitle'>Welcome back! Please enter your details.</p>
        </div>

        {/* Tabs */}
        <div className='login-tabs'>
          <button
            className={`tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign up
          </button>
          <button
            className={`tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Log in
          </button>
        </div>

        {/* Form */}
        {activeTab === 'login' && (
          <form onSubmit={handleSubmit} className='login-form'>
            {/* Email Input */}
            <div className='form-group'>
              <label htmlFor='email' className='form-label'>Email</label>
              <input
                type='email'
                id='email'
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='form-input'
                required
              />
            </div>

            {/* Password Input */}
            <div className='form-group'>
              <label htmlFor='password' className='form-label'>Password</label>
              <div className='password-input-wrapper'>
                <input
                  type={showPassword ? 'password' : 'text'}
                  id='password'
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='form-input'
                  required
                />
                <button
                  type='button'
                  className='password-toggle'
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex='-1'
                >
                  {showPassword ? (
                    <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#9B8AC4' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                      <path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24'/>
                      <line x1='1' y1='1' x2='23' y2='23'/>
                    </svg>
                  ) : (
                    <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#9B8AC4' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                      <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'/>
                      <circle cx='12' cy='12' r='3'/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className='form-footer'>
              <label className='remember-checkbox'>
                <input
                  type='checkbox'
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember for 30 days</span>
              </label>
              <a href='#' className='forgot-password'>Forgot password</a>
            </div>

            {/* Sign In Button */}
            <button type='submit' className='sign-in-btn'>
              Login
            </button>

            {/* Google Sign In */}
            <button type='button' className='google-btn'>
              <svg width='20' height='20' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z' fill='#4285F4'/>
                <path d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z' fill='#34A853'/>
                <path d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z' fill='#FBBC05'/>
                <path d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z' fill='#EA4335'/>
              </svg>
              Sign in with Google
            </button>
          </form>
        )}  

        {/* Sign Up Link */}
        <div className='login-footer'>
          <p>Don't have an account? <a href='#' className='sign-up-link'>Sign up</a></p>
        </div>
      </div>
    </div>
  )
}

export default Login