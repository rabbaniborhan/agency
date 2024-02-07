import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './Routes/routers.jsx'
import { ThemeProvider } from 'next-themes'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
     <ThemeProvider attribute="class" enableSystem={false} defaultTheme="dark">
     <div  className={`bg-[#FCFCFC] dark:bg-[#090e34] max-w-screen-2xl mx-auto`}> <RouterProvider router={router} /></div>
    </ThemeProvider>
   
  </React.StrictMode>,
)
