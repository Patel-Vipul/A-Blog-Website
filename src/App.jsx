import { useEffect, useState } from "react"
import { Header,Footer } from "./Components"
import { useDispatch } from "react-redux";
import authentication from "./Appwrite/authentication"
import { login,logout } from "./Store/authSlice";
import { Outlet } from "react-router-dom";


function App() {

  /* console.log(process.env.REACT_APP_APPWRITE_URL)   //This will give an error cause we have used vite as env
  console.log(import.meta.env.VITE_APPWRITE_URL)  //this is correct cause we are using vite bundler in this project so we have to use environment varibale of vite*/
  // console.log(databaseService.createRow());

  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();


  useEffect(()=>{
    authentication.getCurrentUser()
    .then((userData) => {
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .catch((error) => {console.log("App.jsx :: useEffect :: ",error)})
    .finally(() => setLoading(false))
  },[])
  
  //conditional rendering
  // if(loading){
  //   return 
  //   <>
  //     <Header/>
  //     <div>Loading...</div>
  //     <Footer/>
  //   </>
  // }else{
  //   return <>
  //     <Header/>
  //     <div className="min-h-screen flex flex-wrap justify-center w-full bg-gray-600 text-white"> <div>Welcome to Our Website</div></div>
  //     <Footer/>
  //   </>
  // }

  return loading ? (
    <>
      <Header/>
      <div className="text-center m-10">Loading...</div>
      <Footer/>
    </>
  ) : (
    <>
      <Header/>
      <div className="min-h-screen flex flex-wrap justify-center w-full bg-gray-600 text-white">
        <Outlet/>
        <div>Welcome to Our Website</div>
      </div>
      <Footer/>
    </>
  ) 

}

export default App
