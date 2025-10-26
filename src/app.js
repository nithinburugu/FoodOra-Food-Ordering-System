import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body.js";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Error from "./components/Error.js";
import RestaurantMenu from "./components/RestaurantMenu.js";
// import Grocery from "./components/Grocery.js";
import './index.css';
import UserContext from "./utils/UserContext.js";
import { Provider } from "react-redux";
import  appStore  from "./utils/appStore.js";
import Cart from "./components/Cart.js";


const Grocery = lazy(() => import("./components/Grocery.js")); //lazy  bundling

const About = lazy(() => import("./components/About.js"));

const AppLayout = () => {

  const [userName, setUserName] = useState();

  useEffect(() => {
    const data = {
      name: "Nithin B",
    };
    setUserName(data.name);
  },[]);


     return (
     <Provider store={appStore}>
        <UserContext.Provider value={{loggedInUser : userName, setUserName }}>
          <div className="app">
              <Header />
              {/* *if path is /
              <Body />
              {/**if path is /about */}
              {/* <About /> */}
              {/**if path is /contact */}
              {/* <Contact /> */} 

              <Outlet />
              

          </div>
        </UserContext.Provider>

     </Provider>
      
        
     )
}

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children:[
      {
        path : "/",
        element: <Body />,
      },
      {
        path:  '/about',
        element: <About />,
      },
      {
        path:  '/contact',
        element: <Contact />,
      },
      {
        path:  '/grocery',
        element: <Suspense fallback = {<h1>Loading ....</h1>}>
          <Grocery />
        </Suspense>,
      },
      {
        path: "/restaurants/:resId", //dynamic routing
        element: <RestaurantMenu />
      },
      {
        path : "/cart",
        element: <Cart />
      }
    ],
    errorElement: <Error />
  },
  
]);


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);














































































// const parent = React.createElement("div",{id:"parent"},[
//                      React.createElement("div",{id:"child"},
//                     [React.createElement("h1",{},"h1 tag insideuiuiui the parent"),
//                      React.createElement("h2",{},"h2 tag insiioohiude the parent")]),
//                      React.createElement("div",{id:"child2"},
//                     [React.createElement("h1",{},"h1 tag insideghgh the parent"),
//                      React.createElement("h2",{},"h2 tag insideiyghhoiuio the parent")])
// ]
//    );


// console.log(parent);

// const root  = ReactDOM.createRoot(document.getElementById("root"));
    
// root.render(parent);

// const jsxHeading = <h1>Heading wejhrhwkefkjfsdbkj</h1>;


// const Title =() => (<h1>namaste js using jsx</h1>);

// const HeadingComponent = () => { //this is compoent composition
//     return  (
//         <div><Title />
//         <h1>Hwadifn usign fucntional compornent</h1>;
//         </div>);
    
// }

// const heading = React.createElement("h1",{id:"heg"},"Headingn  h1")