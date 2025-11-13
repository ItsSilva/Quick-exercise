import Dex from "./pages/Dex";
import Field from "./pages/Field";
import { BrowserRouter as Router, Routes, Route } from "react-router";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route index element={<Field />} />
        <Route path="/dex" element={<Dex />} />
      </Routes>
    </Router>
  );
};

export default App;
