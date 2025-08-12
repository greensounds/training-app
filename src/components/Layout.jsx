const Layout = ({ children }) => {

  const header = (
    <header>
      <h1 className="text-gradient">The Training App</h1>
      <p><strong>The 30 simple workouts program</strong></p>
    </header>
  )

  const footer = (
    <footer>
      <p>Built by <a href="https://jesusdiazaguilar.netlify.app/" target="_blank">Jesus</a></p>
    </footer>
  )

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  )
}

export default Layout
