import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Entry from "./pages/EntryDeets";
import CreateNewPost from "./pages/CreateNew";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Entry />} />
          <Route path="/create" element={<CreateNewPost />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
