import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import List from "./List.jsx";
const Router = () => {
    return (
        <BrowserRouter basename="/v3/">
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/list" element={<List />} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router