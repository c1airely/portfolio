import { useEffect, useState } from 'react'
import Nav from './components/Nav/Nav.jsx'
import Footer from './components/Footer/Footer.jsx'
import Landing from './pages/Landing.jsx'

function getLayout() {
  return window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop'
}

function App() {
  const [layout, setLayout] = useState(getLayout)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const updateLayout = () => setLayout(media.matches ? 'mobile' : 'desktop')
    media.addEventListener('change', updateLayout)
    return () => media.removeEventListener('change', updateLayout)
  }, [])

  return (
    <div className={`site site--${layout}`}>
      <Nav layout={layout} />
      <main>
        <Landing layout={layout} />
      </main>
      <Footer layout={layout} />
    </div>
  )
}

export default App
