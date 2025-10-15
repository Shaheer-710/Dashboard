import React from 'react'
import MiniDrawer from './components/Dashboard/Dashboard'
import { Route, Routes } from 'react-router-dom'
import MultiActionAreaCard from './components/Products/cards'
import Home from './screens/Home'
import Users from './screens/Users/Users'
import UserProfile from './screens/Users/UserProfile'
import GithubUserFinder from './screens/GithubUserfinder/Githubuserfinder'

const App = () => {
  return (
    <div>
      <MiniDrawer/>

      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<MultiActionAreaCard/>}/>
      <Route path='/users' element={<Users/>}/>
      <Route path='/users/:id' element={<UserProfile/>}/>
      <Route path='/github' element={<GithubUserFinder/>}/>
      </Routes>
    </div>
  )
}

export default App
