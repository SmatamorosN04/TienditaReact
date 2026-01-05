import Home from '../Home'
import MyAccount from "../MyAccount/index.jsx";
import MyOrder from "../MyOrder/index.jsx";
import MyOrders from "../MyOrders/index.jsx";
import NotFound from "../NotFound/index.jsx";
import SignIn from "../SignIn/index.jsx";
import NavBar from "../../components/navbar/index.jsx";
import './App.css'
import {BrowserRouter, useRoutes} from 'react-router-dom';
import { ShoppingCartProvider} from "../../Context/index.jsx";

const AppRoutes = () => {
  let routes = useRoutes([
    { path: '/', element: <Home /> },
    { path: '/my-account', element: <MyAccount /> },
    { path: '/my-order', element: <MyOrder /> },
    { path: '/my-account', element: <MyAccount /> },
    { path: '/my-orders', element: <MyOrders /> },
    { path: '/#', element: <NotFound /> },
    { path: '/sign-in', element: <SignIn /> }


  ])
  return routes
}

const App = () => {

  return (
<ShoppingCartProvider>
  <BrowserRouter>
    <AppRoutes/>
    <NavBar/>
  </BrowserRouter>
</ShoppingCartProvider>


)
}

export default App
