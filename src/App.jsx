import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Header from "./components/SiteHeader/SiteHeader.jsx";
import Home from './components/Home/Home.jsx'
import PostPagina from './components/PostPage/PostPagina.jsx'
import NieuwePostpagina from './components/NewPostPage/NieuwePostPagina.jsx'
import DetailPagina from './components/DetailPage/DetailPagina.jsx'
import NotFoundPagina from './components/NotFoundPage/NotFoundPagina.jsx'
import Footer from './components/Footer/Footer.jsx'
function App() {
    return (
        <BrowserRouter>
            <div className="page-container">
                <Header />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/posts" element={<PostPagina />} />
                        <Route path="/posts/nieuw" element={<NieuwePostpagina />} />
                        <Route path="/posts/:id" element={<DetailPagina />} />
                        <Route path="*" element={<NotFoundPagina />} />
                    </Routes>
                </main>

               <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App
