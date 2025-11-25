import { useState } from 'react'
import './App.css'
import {Route, RouterProvider, createRoutesFromElements,  createBrowserRouter} from "react-router-dom"
import { Navigate } from 'react-router-dom'
import {routes} from "./routes/routes"
import { Suspense } from 'react'
import SuspenseLoader from './common/SuspenseLoader'
import { lazy } from 'react'
const ErrorComponent = lazy(()=>{
  return import("@/common/ErrorComponent")
})


const router = createBrowserRouter(
    createRoutesFromElements(

       <>

      <Route path="/" element={<Navigate to={`${routes.emails.path}/inbox`} replace />} />


      <Route path={routes.main.path} element={<routes.main.element />}>

        <Route
          path={`${routes.emails.path}/:type`}
          element={<routes.emails.element />}
          errorElement={<ErrorComponent />}
        />

  
        <Route
          path={routes.view.path}
          element={<routes.view.element />}
          errorElement={<ErrorComponent />}
        />
      </Route>


      <Route path="*" element={<Navigate to={`${routes.emails.path}/inbox`} replace />} />
    </>

    )
  )

function App() {
  const [count, setCount] = useState(0)

  
  return (
    <Suspense fallback={<SuspenseLoader/>}>
      <RouterProvider router = {router} />

    </Suspense>
      
    
  )
}

export default App
