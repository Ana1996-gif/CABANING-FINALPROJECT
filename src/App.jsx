import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom"; // ✅ fixed
import Navigation from "./component/Navigation"; // make sure this is imported
import User from "./pages/User";
import Sales from "./pages/Sales";
import Feed from "./pages/Feed";
import Health from "./pages/Health";
import Bird from "./pages/Bird";
import Home from './pages/Home';

function App() {
  return (
    <div className="App-content">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/user" element={<User />} />
          <Route path="/bird" element={<Bird />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/health" element={<Health />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
