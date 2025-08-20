import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile, refreshtoken } from "../features/user/authActions";

export default function useAuth(){
    const {refresh_token,access_token,userInfo,loading}  = useSelector((state)=>state.auth);
    const [checkingToken, setCheckingToken] = useState(true);
    const dispatch = useDispatch();
    
    useEffect(() => {
        const checkAuth = () => {
          // Check if refresh token is present and access token is absent.
          if (!access_token && refresh_token) {
            dispatch(refreshtoken());
          }
          
          // Get User Profile
          if(access_token && Object.keys(userInfo).length === 0){
            dispatch(fetchUserProfile());
          }
         
        };
        checkAuth();
        setCheckingToken(false);
      }, [access_token, dispatch, refresh_token,userInfo]);


      return {checkingToken:checkingToken||loading,isAuthenticated:Boolean(access_token)};

}

