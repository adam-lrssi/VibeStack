import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Pages
import MusicPlayer from '../Page/MusicPlayer'

function RouterApp() {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<MusicPlayer />} />
        </Routes>
    </Router>
)
}

export default RouterApp