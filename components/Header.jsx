import { useState } from "react"
import { ThemeContext } from "../contexts/ThemeContext"
import { useTheme } from "../hooks/useTheme"

export default function Header() {
  const [isDark,setIsDark] = useTheme()
  // if(isDark){
  //   document.body.classList.add('dark')
  // } else {
  //   document.body.classList.remove('dark')
  // }
  return (
  <header className={`header-container ${isDark? 'dark' : ''}`}>
      <div className="header-content">
        <h2 className="title">
          <a href="/">Where in the worlds?</a>
        </h2>
        <p className="theme-changer" onClick={() => {
          
          setIsDark(!isDark)
          localStorage.setItem('isDarkMode', !isDark)
        }}>
          <i className={`fa-regular fa-${isDark ? 'sun' : 'moon'}`} />
          &nbsp;&nbsp;{isDark ? 'Light' : 'Dark'} Mode
        </p>
      </div>
    </header>
  )
}