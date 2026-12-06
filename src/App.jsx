
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'

import { Home } from './pages/Home'
import { Layout } from './components/Layout'


export const myRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Home /> },
    ]
  }
])

function App() {
  return  (

    <RouterProvider router={myRouter}/>

  ) 
}

export default App
