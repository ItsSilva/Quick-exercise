import Dex from "./pages/dex";
import Field from "./pages/Field";
import { BrowserRouter as Router, Routes, Route } from "react-router";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Field />} />
        <Route path="/dex" element={<Dex />} />
      </Routes>
    </Router>
  );
};

export default App;
