
import './App.css';
import {  Routes, Route, BrowserRouter } from "react-router-dom";
import Homes from "./pages/Home"

function App() {
  return (
    <BrowserRouter>
   <Routes>
     <Route path="/" element={<Homes />} />
   </Routes>
   </BrowserRouter>
  );
}

export default App;
