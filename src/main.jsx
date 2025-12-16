import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './Store/store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {  Protected } from './Components/index.js'
import {SignUpPage,LoginPage,Home,AllPostPage,AddPost,EditPostPage, PostPage} from "./Pages/index.js"

const router = createBrowserRouter([
  {
    path : "/",
    element : <App/>,
    children : [
      {
        path : "/",
        element : <Home/>,
      },
      {
        path : "login",
        element : (
          <Protected authentication={false}>
            <LoginPage/>
          </Protected>
        )
      },

      {
        path: "singup",
        element : (
          <Protected authentication={false}>
            <SignUpPage/>
          </Protected>
        )
      },

      {
        path: "all-posts",
        element: (
          <Protected authentication>
            {" "}
            <AllPostPage/>
          </Protected>
        )
      },

      {
        path: "add-post",
        element : (
          <Protected authentication>
            {" "}
            <AddPost/>
          </Protected>
        )
      },

      {
        path:"edit-post/:slug",
        element:(
          <Protected authentication>
            <EditPostPage/>
          </Protected>
        )
      },

      {
        path: "post/:slug",
        element: <PostPage/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
