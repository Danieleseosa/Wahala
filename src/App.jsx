import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Entry from "./pages/EntryDeets";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Entry />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
