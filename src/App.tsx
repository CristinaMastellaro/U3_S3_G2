import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MyNav from "./components/MyNay";
import Articles from "./components/Articles";
import DetailsArticle from "./components/DetailsArticle";

function App() {
  return (
    <BrowserRouter>
      <MyNav />
      <Routes>
        <Route path="/" element={<Articles />} />
        <Route path="/article/:id" element={<DetailsArticle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
