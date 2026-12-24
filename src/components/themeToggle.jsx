import { useEffect, useState } from 'react'

function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('akvani-theme')

    if (savedTheme) return savedTheme

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('akvani-theme', theme)

  console.log('Theme:', theme)
  console.log(
    'Icon color:',
    getComputedStyle(document.documentElement)
      .getPropertyValue('--text')
  )
}, [theme])

  const toggleTheme = () => {
    setTheme(current => current === 'light' ? 'dark' : 'light')
  }

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === 'light' ? 'DARK' : 'LIGHT'}
    </button>
  )
}

export default ThemeToggle