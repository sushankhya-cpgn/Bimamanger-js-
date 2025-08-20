import InsuranceForm from '../pages/InsuranceForm';
import { BrowserRouter as Router, Routes, Route,  Outlet, Navigate } from 'react-router-dom';
import './App.css';
import LoginPage from '../pages/LoginPage';
import useAuth from '../hooks/useAuth';
import CircularLoader from '../components/Loader/CircularLoader';
import { useSelector } from 'react-redux';


function ProtectedRoute() {
const {loading}  = useSelector((state)=>state.auth);
const {checkingToken,isAuthenticated} = useAuth();
if (checkingToken || loading) {
    return <div className="h-screen w-screen flex justify-center items-center text-7xl"><CircularLoader/></div>
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}


function App(){
  return(
    <Router>
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        <Route element={<ProtectedRoute/>}>
        <Route path='/' element={<InsuranceForm/>}/>
        </Route>
      </Routes>
    </Router>
  );
}

export default App


