import useTheme from '../hooks/useTheme'

export default function ThemeToggle() {
  const [theme, setTheme] = useTheme()
  return (
    <button
      aria-pressed={theme === 'dark'}
      className="theme-toggle"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: 'var(--brand)'
      }}
    >
      {theme === 'dark' ? '🌞' : '🌙'}
    </button>
  )
}
