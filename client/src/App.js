import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { CreateRecipe } from "./pages/CreateRecipe";
import { SavedRecipe } from "./pages/SavedRecipe";
import { Navbar } from "./components/Navbar";
import UpdateRecipe from "./pages/UpdateRecipe";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PageNotFound from "./pages/PageNotFound";
import LandingPage from "./pages/LandingPage";
import { ToastContainer } from "react-toastify";
import ViewRecipe from "./pages/ViewRecipe";

function App() {
  return (
    <>
      <div className="App">
        <Router>
          <Navbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/create-recipe" element={<CreateRecipe />} />
              <Route path="/saved-recipe" element={<SavedRecipe />} />
              <Route path="/:id" element={<ViewRecipe />} />
              <Route path="/recipes/:id/update" element={<UpdateRecipe />} />
              <Route path="/*" element={<PageNotFound />} />
            </Routes>
          </div>
        </Router>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;

{
  // import { Auth } from "./pages/Auth";
  /* <Route path="/auth" element={<Auth />} /> */
}
