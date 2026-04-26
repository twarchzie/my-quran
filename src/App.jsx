import Navbar from "./components/Navbar";
import Content from "./components/Content";
import { HashRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DetailSurat from "./pages/DetailSurat";

function App() {
  return (
    <div className="container-fluid p-0">
      <HashRouter>
        <div className="row g-0">
          <div className="col-md-3">
            <Navbar />
          </div>
          <div className="col-md-9">
            <Content>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/surat/:id" element={<DetailSurat />} />
              </Routes>
            </Content>
          </div>
        </div>
      </HashRouter>
    </div>
  );
}

export default App;