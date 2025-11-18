import Home from "./Components/Home/Home";
import {
  BrowserRouter,
  createBrowserRouter,
  // Route,
  RouterProvider,
  // Routes,
} from "react-router-dom";
import Fruits from "./Components/Fruits/Fruits";
import Dairy from "./Components/Dairy/Dairy";
import SeaFood from "./Components/SeaFood/SeaFood";
import AllProducts from "./Components/AllProducts/AllProducts";
import Layout from "./Components/Layout/Layout";
import Process from "./Components/Process/Process";
import Testimonilas from "./Components/Testimonials/Testimonilas";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },

        {
          path: "/dairy",
          element: <Dairy />,
        },

        {
          path: "/seafood",
          element: <SeaFood />,
        },

        {
          path: "/allproducts",
          element: <AllProducts />,
        },

        {
          path: "/process",
          element: <Process />,
        },

        {
          path: "/testimonials",
          element: <Testimonilas />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
  // return (
  //   <BrowserRouter>
  //     <Routes>
  //       <Route path="/" element={<Home />} />
  //       <Route path="/fruits" element={<Fruits />} />
  //       <Route path="/dairy" element={<Dairy />} />
  //       <Route path="/seafood" element={<SeaFood />} />
  //       <Route path="/allproducts" element={<AllProducts />} />
  //     </Routes>
  //   </BrowserRouter>
  // );
};

export default App;
