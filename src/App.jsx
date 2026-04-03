import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./components/Body"
import SignUp from "./components/SignUp";
import LoginPage from "./components/LoginPage";
import Profile from "./components/Profile";


function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<Profile />} />

          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App


