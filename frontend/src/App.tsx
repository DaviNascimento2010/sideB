import { Route, Routes } from 'react-router'
import './static/commom.css'
import Home from './pages/Home'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={ <Home/> } />
    </Routes>
  )
}