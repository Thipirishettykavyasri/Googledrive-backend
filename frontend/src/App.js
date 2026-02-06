import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Drive from "./pages/Drive";


<Route path="/register" element={<Register />} />

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/drive" element={<Drive />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
