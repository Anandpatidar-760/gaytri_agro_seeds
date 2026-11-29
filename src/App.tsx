import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About, Contact, Home, ImportExport, NotFound, Privacy, ProductCategory, ProductDetail, Products, Quality, Sustainability } from './pages/Pages'

function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><Layout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:slug" element={<ProductCategory />} />
    <Route path="/products/:slug/:productSlug" element={<ProductDetail />} />
    <Route path="/import-export" element={<ImportExport />} />
    <Route path="/quality-certifications" element={<Quality />} />
    <Route path="/sustainability" element={<Sustainability />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Layout></BrowserRouter>
}

export default App
