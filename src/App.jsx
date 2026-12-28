import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { supabase } from './lib/supabase'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const siteName = 'Derbyshire Childrens Services Directory'

  const [liveCategories, setLiveCategories] = useState([])

  // Retrieve categories from Supabase
  useEffect(() => {
    async function getCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug, icon')

      if (error) {
        console.error(error)
        return
      }

      setLiveCategories(data)
    }

    getCategories()
  }, [])

  return (
    <>
      {/* Site header*/}

      <SiteHeader siteName={siteName} />

      {/* HomePage*/}
    <main>
      <Routes>
      <Route path="/" element={<HomePage liveCategories={liveCategories} siteName={siteName}/>}/>
      <Route path='/services' element={<ServicesPage siteName={siteName}/>} />
      <Route path="*" element={<NotFoundPage />}/>
      </Routes>
    </main>
      {/* Site footer */}

      <SiteFooter siteName={siteName} />
    </>
  )
}