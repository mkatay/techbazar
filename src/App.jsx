
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'

import { Home } from './pages/Home'
import { Layout } from './components/Layout'
import { Products } from './pages/Products'
import { Login } from './pages/Login'
import { AddProduct } from './pages/AddProduct'
import { ProtectedRoute } from './components/ProtectedRoute'


export const myRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:categoryId', element: <Products /> },
      { path: 'login', element: <Login /> },
      {
        element: <ProtectedRoute />,
        children: [
            { path: 'add-product', element: <AddProduct /> },
        ]
      }
    ]
  }
])

function App() {
  return  (

    <RouterProvider router={myRouter}/>

  ) 
}

export default App
