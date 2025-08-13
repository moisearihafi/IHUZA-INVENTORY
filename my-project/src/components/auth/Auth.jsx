"use client"

import { useState } from "react"
import LoginForm from "./LoginForm"
import SignUpForm from "./SignUpForm"

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true)

  const switchToSignup = () => setIsLogin(false)
  const switchToLogin = () => setIsLogin(true)

  return (
    <div>
      {isLogin ? (
        <LoginForm onSwitchToSignup={switchToSignup} />
      ) : (
        <SignUpForm onSwitchToLogin={switchToLogin} />
      )}
    </div>
  )
}

export default Auth 