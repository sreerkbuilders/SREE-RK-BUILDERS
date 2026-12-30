import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Layout from './components/Layout.jsx'
import Splash from './components/Splash.jsx'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'

export default function App() {
  const { pathname } = useLocation()
  const [splash, setSplash] = useState(pathname === '/')

  return (
    <>
      {splash && <Splash onDone={() => setSplash(false)} />}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Route>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  )
}
