import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'
import MainLayout from "@/components/layout/MainLayout"
import Home from "@/pages/Home"
import Login from "@/pages/Login"
import PropertyDetails from '@/pages/PropertyDetails';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />} >
      <Route index element={<Home/>} />
      <Route path="property/:id" element={<PropertyDetails/>} />
      <Route path="login" element={<Login/>} />
    </Route>
  )
);

export default router;