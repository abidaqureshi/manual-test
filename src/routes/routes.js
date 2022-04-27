import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from '../pages/home';
import {Questions} from '../pages/Questions';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export const Router = () => {

    return (
        <BrowserRouter>
            <Routes >
                <Route path="/" element={<Home/>} />
                <Route path="questionnaire" element={<Questions/>}/>
            </Routes>
        </BrowserRouter>
    );

}