// // import { Children } from 'react';
// import {BrowserRouter,RouterProvider, createBrowserRouter} from 'react-router-dom';
// import MainLayour from './components/layouts/MainLayour';
// import Home from './pages/Home';
// import FetchRQ from './pages/FetchRQ';
// import FetchOld from './pages/FetchOld';
// // import { RouterProvider } from 'react-router-dom';



// const router =createBrowserRouter(
//   [
//     {
//       path:'/',
//       element : <MainLayour/>,

//       Children :
//       [{
//         path:'/',
//       element : <Home/>,
//       },
//       {
//       path:'/ro',
//       element : <FetchOld/>
//       },{
//         path:'/rq',
//       element : <FetchRQ/>,
//       }
    

//   ]
// }
// ])









// // const router1 =BrowserRouter([
// // {
// //  path:"/",
// //  element:<mainLayour/>,
// //  children:
// //   [
// // {
// //   path:"/",
// //   element:<Home/>,
// // },{
// //   path:"/",
// //   element:<Home/>,
// // },{
// //   path:"/",
// // element:<Home/>,
// // }

// //   ]
 

// // }

// // ])

// const app =()=>{
//   return (
//     <RouterProvider router={router} />
//   )
// }
// export default app


import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {MainLayour} from './components/layouts/MainLayour';
import Home from './pages/Home';
import FetchRQ from './pages/FetchRQ';
import {FetchOld} from './pages/FetchOld';


// import { FetchIndv } from "./components/UI/FetchIndv";
// import { InfiniteScroll } from "./Pages/InfiniteScroll";
// 
// Create a router
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayour />,
    children: [
      {
        path: "/a",
        element: <Home />,
      },
      {
        path: "/trad",
        element: <FetchOld />,
      },
      {
        path: "/rq",
        element: <FetchRQ />,
      },
      // {
      //   path: "/rq/:id",
      //   element: <FetchIndv />,
      // },
      // {
      //   path: "/infinite",
      //   element: <InfiniteScroll />,
      // },
    ],
  },
]);

const App = () => {
  // const queryClient = new QueryClient();

  return (
    // <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}></RouterProvider>
      // <ReactQueryDevtools initialIsOpen={false} />
    // </QueryClientProvider>
  );
};

export default App;