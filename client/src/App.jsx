import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css'
import Login from './pages/Login'
import Orders from './pages/Orders';
import Portfolio from './pages/Portfolio';
import Trading from './pages/Trading';
import Market from './pages/Markets';


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Navigate to = "/login"/>}/>

        <Route path='/login' element={<Login/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/trading/:id' element={<Trading/>}/>
        <Route path='/market' element={<Market/>}/>
        <Route path='*' element={<h2>404: Page Not Found</h2>}/>
        

      </Routes>
    </Router>
  )
}

export default App
