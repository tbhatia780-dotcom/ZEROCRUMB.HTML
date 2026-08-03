import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import SplashScreen from "./pages/SplashScreen";
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import NGOFood from "./pages/NGOFood";
import Login from "./pages/Login";
import DonorDashboard from "./pages/DonorDashboard";
import NGODashboard from "./pages/NGODashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MyDonations from "./pages/MyDonations";


import Navbar from "./Components/Navbar";


function AppContent(){

    const location = useLocation();

    return(

        <>

            {location.pathname !== "/" && <Navbar />}

            <Routes>

                <Route path="/" element={<SplashScreen />} />

<Route path="/home" element={<Home />} />

               

                <Route
                    path="/donate"
                    element={<Donate />}
                />

                <Route
                    path="/ngo-food"
                    element={<NGOFood />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />
                <Route
    

              
                    path="/my-donations"
                    element={<MyDonations />}
                />

                <Route
                    path="/donor-dashboard"
                    element={<DonorDashboard />}
                />

                <Route
                    path="/ngo-dashboard"
                    element={<NGODashboard />}
                />

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

            </Routes>

        </>

    );

}


function App(){

    return(

        <BrowserRouter>

            <AppContent />

        </BrowserRouter>

    );

}

export default App;