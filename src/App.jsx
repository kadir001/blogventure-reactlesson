import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import SiteHeader from "./components/SiteHeader/SiteHeader.jsx";
import Home from './components/Home/Home.jsx'
import PostPagina from './components/PostPage/PostPagina.jsx'
import NieuwePostpagina from './components/NewPostPage/NieuwePostPagina.jsx'
import DetailPagina from './components/DetailPage/DetailPagina.jsx'

function App() {
    return (
        <BrowserRouter>
            <div className="page-container">
                <SiteHeader />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/posts" element={<PostPagina />} />
                        <Route path="/posts/nieuw" element={<NieuwePostpagina />} />
                        <Route path="/posts/:id" element={<DetailPagina />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}

export default App
