import { Children, useState } from 'react';
import { Route, Routes } from "react-router";
import Header from './Header';
import Home from './pages/Home';
import Contact from './pages/Contact';
// import Mobile from './pages/Mobile';
// import Laptop from './pages/Laptop';
import About from './Pages/About';
// import Product from './pages/Product';
import Blog from './pages/Blog';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Products from './pages/Products';
import Services from './pages/Services';
import Signup from './pages/Signup';
import Team from './pages/Team';
import Member from './pages/Member';
import Company from './pages/Company';
import WebService from './pages/WebService';
import AppService from './pages/AppService';
import ProductDetails from './pages/ProductDetails';
import Reviews from './pages/Reviews';
import Specs from './pages/Specs';
import BlogDetails from './pages/BlogDetails';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Security from './pages/Security';





function App() {
  // const arrObj = [

  //   {
  //     path: '/',
  //     element: <Home />
  //   },
  //   {
  //     path: '/about',
  //     element: <About />,
  //     child: [
  //       {
  //         path: 'mobile',
  //         element: <Mobile />
  //       },
  //       {
  //         path: 'laptop',
  //         element: <Laptop />
  //       },
  //     ]
  //   },
  //   {
  //     path: '/contact',
  //     element: <Contact />
  //   },


  //   {
  //     path: '/product',
  //     element: <Product />
  //   },
  // ]





  const arrData = [
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/about",
      element: <About />,
      children: [
        {
          path: "team",
          element: <Team />,
          children: [
            {
              path: "member/:id",
              element: <Member />,
            },
          ],
        },
        {
          path: "company",
          element: <Company />,
        },
      ],
    },
    {
      path: "/services",
      element: <Services />,
      children: [
        {
          path: "web",
          element: <WebService />,
        },
        {
          path: "app",
          element: <AppService />,
        },
      ],
    },
    {
      path: "/products",
      element: <Products />,
      children: [
        {
          path: ":productId",
          element: <ProductDetails />,
          children: [
            {
              path: "reviews",
              element: <Reviews />,
            },
            {
              path: "specs",
              element: <Specs />,
            },
          ],
        },
      ],
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path: "/blog",
      element: <Blog />,
      children: [
        {
          path: ":blogDetails",
          element: <BlogDetails />,
        },
      ],
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children: [
        {
          path: "profile",
          element: <Profile />,
        },
        {
          path: "settings",
          element: <Settings />,
          children: [
            {
              path: "security",
              element: <Security />,
            },
          ],
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/cart",
      element: <Cart />,
    },
  ];






  return (
    <>
      <Header />
      {/* <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} >
          <Route path='mobile' element={<Mobile />} />
          <Route path='laptop' element={<Laptop />} />
        </Route>
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:id' element={<Product />} />
      </Routes> */}




      {/* <Routes>
        {arrObj.map((item, index) => (
          <Route key={index} path={item.path} element={item.element} >
            {item.child && item.child.map((item,index) => (
              <Route key= {index} path = {item.path} element = {item.element} />
            ))}
          </Route>
          
        ))}
      </Routes> */}





      <Routes>

        {arrData.map((item, index) => (
          <Route key={index} path={item.path} element={item.element} >

            {item.children && item.children.map((item, index) => (
              <Route key={index} path={item.path} element={item.element} >

                {item.children && item.children.map((item, index) => (
                  <Route key={index} path={item.path} element={item.element} />
                ))}

              </Route>
            ))}

          </Route>
        ))}

      </Routes>






    </>
  )
}

export default App
