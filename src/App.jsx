
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'

import { Home } from './pages/Home'
import { Layout } from './components/Layout'
import { Products } from './pages/Products'
import { Login } from './pages/Login'


export const myRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'login', element: <Login /> },
    ]
  }
])

function App() {
  return  (

    <RouterProvider router={myRouter}/>

  ) 
}

export default App
