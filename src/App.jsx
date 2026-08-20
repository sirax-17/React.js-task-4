import { useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
  const [darkMode, setDarkMode] = useState(false)
  const [isSignedIn, setIsSignedIn] = useState(false)
  const increment = () => {
    setCount(count + 1)
  }
  const decrement = () => {
    setCount(count - 1)
  }
  const reset = () => {
    setCount(0)
  }

  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }
  return (
    <div className={darkMode ? 'app dark' : 'app'}>

      {/* Header */}
      <header className="header">
        <div>
          <h1>React State Manager</h1>
          <p>useState Hook Demonstration</p>
        </div>
        <button className="theme-button" onClick={toggleTheme}>
          {darkMode ? '☀️ Light Theme' : '🌙 Dark Theme'}
        </button>
      </header>

      {/* Main Content */}
      <main className="container">

        {/* Counter Card */}
        <section className="card">
          <h2>Counter</h2>
          <div className="count-display">
            {count}
          </div>
          <div className="button-group">
            <button
              className="decrement"
              onClick={decrement}
            >
              − Decrement
            </button>
            <button
              className="reset"
              onClick={reset}
            >
              Reset
            </button>
            <button
              className="increment"
              onClick={increment}
            >
              + Increment
            </button>
          </div>
        </section>

        {/* Sign In / Sign Out Card */}
        <section className="card auth-card">
          {!isSignedIn ? (

            // Sign In UI
            <div className="auth-content">
              <div className="icon">🔐</div>
              <h2>Sign In</h2>
              <p>
                Sign in to access your account and continue.
              </p>
              <button
                className="sign-in-button"
                onClick={() => setIsSignedIn(true)}
              >
                Sign In
              </button>
            </div>
          ) : (

            // Welcome UI
            <div className="auth-content">
              <div className="icon">👋</div>
              <h2>Welcome Home!</h2>
              <p>
                You have successfully signed in.
              </p>
              <button
                className="sign-out-button"
                onClick={() => setIsSignedIn(false)}
              >
                Sign Out
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>Task 4 — React useState Hook</p>
      </footer>
    </div>
  )
}
export default App