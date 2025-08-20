// import axios from "axios"
// import {createAsyncThunk} from "@reduxjs/toolkit"
// import Cookies from "js-cookie"

// const backendURL = 'https://api.escuelajs.co';

// export const userLogin = createAsyncThunk( 
//     'auth/login',async({email,password},{rejectWithValue})=>{
//     try{
//         const config = {
//             headers:{
//                 'Content-type':'application/json',
//             },
//         }

//         const {data} = await axios.post(`${backendURL}/api/v1/auth/login`,{email,password},config);
//         // Cookies.set("access_token",data.access_token,{expires:1/24,secure:true,sameSite:"Strict"}); // 1 hour
//         Cookies.set("access_token", data.access_token, {
//             expires: 1/24,
//             secure: true,
//             sameSite: "Strict"
//           });
//         Cookies.set("refresh_token",data.refresh_token,{expires:7,secure:true,sameSite:"Strict"}); // 7 days
//         return data;
//     }
//     catch(error){
//         if(error.response && error.response.data.message){
//             return rejectWithValue(error.response.data.message);
//         }
//         else{
//            return rejectWithValue(error.message); 
//         }
//     }

// }         
// )

// export const registerUser = createAsyncThunk( 
//     'auth/register',async({firstName,email,password},{rejectWithValue})=>{
//     try{
//         const config = {
//             headers:{
//                 'Content-type':'application/json',
//             },
//         }

//         await axios.post(`${backendURL}/api/user/register`,{firstName,email,password},config);

//     }
//     catch(error){
//         if(error.response && error.response.data.message){
//             return rejectWithValue(error.response.data.message);
//         }
//         else{
//            return rejectWithValue(error.message); 
//         }
//     }

// }         
// )

// export const fetchUserProfile = createAsyncThunk(
//     'auth/fetchProfile',
//     async (_, { rejectWithValue, dispatch }) => {
//       try {
//         let token = Cookies.get("access_token");
        
//         // If no access_token but refresh_token exists, try refreshing
//         if (!token) {
//           const refresh_token = Cookies.get("refresh_token");
//           if (refresh_token) {
//             const refreshResult = await dispatch(refreshtoken());
//             if (refreshtoken.fulfilled.match(refreshResult)) {
//               token = Cookies.get("access_token");
//               if (!token) {
//                 await dispatch(userLogout());
//                 return rejectWithValue("Session expired. Please login again.");
//               }
//             } else {
//               await dispatch(userLogout());
//               return rejectWithValue("Token refresh failed. Please login again.");
//             }
//           } else {
//             await dispatch(userLogout());
//             return rejectWithValue("No access or refresh token available.");
//           }
//         }

//         const config = {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         };

//         const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, config);
//         console.log("User data fetched from API:", data);
//         Cookies.set("userInfo",JSON.stringify(data),{expires:7,secure:true,sameSite:"Strict"}); // 7 days
//         return data;
//       } catch (error) {
//         console.log("Profile fetch error:", error.message);

//         if (error.response?.status === 401) {
//           const refreshResult = await dispatch(refreshtoken());

//           if (refreshtoken.fulfilled.match(refreshResult)) {
//             const new_access_token = Cookies.get("access_token");

//             if (!new_access_token) {
//               await dispatch(userLogout());
//               return rejectWithValue("Session expired. Please login again.");
//             }

//             try {
//               const retryConfig = {
//                 headers: {
//                   Authorization: `Bearer ${new_access_token}`,
//                 },
//               };

//               const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, retryConfig);
//               console.log("User data fetched after retry:", data);
//               return data;
//             } catch (retryError) {
//               console.log("Retry failed:", retryError.message);
//               await dispatch(userLogout());
//               return rejectWithValue("Retry failed. Please login again.");
//             }
//           } else {
//             await dispatch(userLogout());
//             return rejectWithValue("Token refresh failed. Please login again.");
//           }
//         }

//         await dispatch(userLogout());
//         return rejectWithValue(error.response?.data?.message || error.message);
//       }
//     }
// )
  
// export const refreshtoken = createAsyncThunk(
//     'auth/refreshToken',
//     async (_, { rejectWithValue }) => {
//       try {
//         const refresh_token = Cookies.get("refresh_token");
//         if (!refresh_token) {
//           return rejectWithValue("No refresh token available");
//         }
  
//         const config = {
//           headers: {
//             'Content-type': 'application/json',
//           },
//         };
  
//         const { data } = await axios.post(
//           `${backendURL}/api/v1/auth/refresh-token`,
//           { refreshToken: refresh_token },
//           config
//         );
  
//         Cookies.set("access_token", data.access_token, {
//           expires: 1 / 24, // 1 hour
//           secure: true,
//           sameSite: "Strict",
//           httpOnly: true,
//         });
  

//         return data;
//       } catch (error) {
//         return rejectWithValue(error.response?.data.message || error.message);
//       }
//     }
//   );

// export const userLogout = createAsyncThunk(
//     'auth/logout',async(_,{rejectWithValue})=>{
//         try{
//             Cookies.remove("access_token");
//             Cookies.remove("refresh_token");
//             return null;

//         }
//         catch(error){
//             return rejectWithValue(error.response?.data.message || error.message);
//         }
//     }
// )




// // import axios from "axios"
// // import { createAsyncThunk } from "@reduxjs/toolkit"
// // import Cookies from "js-cookie"

// // const backendURL = 'https://api.escuelajs.co';

// // export const userLogin = createAsyncThunk( 
// //     'auth/login', async ({email, password}, {rejectWithValue}) => {
// //     try {
// //         const config = {
// //             headers: {
// //                 'Content-type': 'application/json',
// //             },
// //         }

// //         const {data} = await axios.post(`${backendURL}/api/v1/auth/login`, {email, password}, config);
// //         Cookies.set("access_token", data.access_token, {
// //             expires: 1/24,
// //             secure: true,
// //             sameSite: "Strict"
// //         });
// //         Cookies.set("refresh_token", data.refresh_token, {
// //             expires: 7,
// //             secure: true,
// //             sameSite: "Strict"
// //         });
// //         return data;
// //     } catch (error) {
// //         if (error.response && error.response.data.message) {
// //             return rejectWithValue(error.response.data.message);
// //         } else {
// //            return rejectWithValue(error.message); 
// //         }
// //     }
// // })

// // export const registerUser = createAsyncThunk( 
// //     'auth/register', async ({firstName, email, password}, {rejectWithValue}) => {
// //     try {
// //         const config = {
// //             headers: {
// //                 'Content-type': 'application/json',
// //             },
// //         }

// //         await axios.post(`${backendURL}/api/user/register`, {firstName, email, password}, config);
// //     } catch (error) {
// //         if (error.response && error.response.data.message) {
// //             return rejectWithValue(error.response.data.message);
// //         } else {
// //            return rejectWithValue(error.message); 
// //         }
// //     }
// // })

// // export const fetchUserProfile = createAsyncThunk(
// //     'auth/fetchProfile',
// //     async (_, { rejectWithValue, dispatch }) => {
// //       try {
// //         let token = Cookies.get("access_token");
        
// //         // If no access_token but refresh_token exists, try refreshing
// //         if (!token) {
// //           const refresh_token = Cookies.get("refresh_token");
// //           if (refresh_token) {
// //             const refreshResult = await dispatch(refreshtoken());
// //             if (refreshtoken.fulfilled.match(refreshResult)) {
// //               token = Cookies.get("access_token");
// //               if (!token) {
// //                 await dispatch(userLogout());
// //                 return rejectWithValue("Session expired. Please login again.");
// //               }
// //             } else {
// //               await dispatch(userLogout());
// //               return rejectWithValue("Token refresh failed. Please login again.");
// //             }
// //           } else {
// //             await dispatch(userLogout());
// //             return rejectWithValue("No access or refresh token available.");
// //           }
// //         }

// //         const config = {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //           },
// //         };

// //         const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, config);
// //         console.log("User data fetched from API:", data);
// //         return data;
// //       } catch (error) {
// //         console.log("Profile fetch error:", error.message);

// //         if (error.response?.status === 401) {
// //           const refreshResult = await dispatch(refreshtoken());

// //           if (refreshtoken.fulfilled.match(refreshResult)) {
// //             const new_access_token = Cookies.get("access_token");

// //             if (!new_access_token) {
// //               await dispatch(userLogout());
// //               return rejectWithValue("Session expired. Please login again.");
// //             }

// //             try {
// //               const retryConfig = {
// //                 headers: {
// //                   Authorization: `Bearer ${new_access_token}`,
// //                 },
// //               };

// //               const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, retryConfig);
// //               console.log("User data fetched after retry:", data);
// //               return data;
// //             } catch (retryError) {
// //               console.log("Retry failed:", retryError.message);
// //               await dispatch(userLogout());
// //               return rejectWithValue("Retry failed. Please login again.");
// //             }
// //           } else {
// //             await dispatch(userLogout());
// //             return rejectWithValue("Token refresh failed. Please login again.");
// //           }
// //         }

// //         await dispatch(userLogout());
// //         return rejectWithValue(error.response?.data?.message || error.message);
// //       }
// //     }
// // )

// // export const refreshtoken = createAsyncThunk(
// //     'auth/refreshToken',
// //     async (_, { rejectWithValue }) => {
// //       const maxRetries = 3;
// //       let attempt = 0;

// //       while (attempt < maxRetries) {
// //         try {
// //           const refresh_token = Cookies.get("refresh_token");
// //           if (!refresh_token) {
// //             Cookies.remove("access_token");
// //             Cookies.remove("refresh_token");
// //             return rejectWithValue("No refresh token available");
// //           }

// //           const config = {
// //             headers: {
// //               'Content-type': 'application/json',
// //             },
// //           };

// //           const { data } = await axios.post(
// //             `${backendURL}/api/v1/auth/refresh-token`,
// //             { refreshToken: refresh_token },
// //             config
// //           );

// //           Cookies.set("access_token", data.access_token, {
// //             expires: 1 / 24,
// //             secure: true,
// //             sameSite: "Strict",
// //             httpOnly: true,
// //           });

// //           if (data.refresh_token) {
// //             Cookies.set("refresh_token", data.refresh_token, {
// //               expires: 7,
// //               secure: true,
// //               sameSite: "Strict",
// //               httpOnly: true,
// //             });
// //           }

// //           return data;
// //         } catch (error) {
// //           attempt++;
// //           if (attempt === maxRetries) {
// //             Cookies.remove("access_token");
// //             Cookies.remove("refresh_token");
// //             return rejectWithValue(error.response?.data.message || error.message);
// //           }
// //           await new Promise((resolve) => setTimeout(resolve, 1000));
// //         }
// //       }
// //     }
// // )

// // export const userLogout = createAsyncThunk(
// //     'auth/logout', async (_, {rejectWithValue}) => {
// //         try {
// //             Cookies.remove("access_token");
// //             Cookies.remove("refresh_token");
// //             return null;
// //         } catch (error) {
// //             return rejectWithValue(error.response?.data.message || error.message);
// //         }
// //     }
// // )

import axios from "axios"
import {createAsyncThunk} from "@reduxjs/toolkit"
import Cookies from "js-cookie"

const backendURL = 'https://api.escuelajs.co';

// Global variables to handle race conditions
let refreshPromise = null;
let isRefreshing = false;

// Helper function to safely refresh token
const safeRefreshToken = async (dispatch) => {
  // If already refreshing, return the existing promise
  if (refreshPromise) {
    return refreshPromise;
  }

  // Start the refresh process
  isRefreshing = true;
  refreshPromise = dispatch(refreshtoken());

  try {
    const result = await refreshPromise;
    return result;
  } finally {
    // Reset the promise and flag when done
    refreshPromise = null;
    isRefreshing = false;
  }
};

export const userLogin = createAsyncThunk( 
    'auth/login',async({email,password},{rejectWithValue})=>{
    try{
        const config = {
            headers:{
                'Content-type':'application/json',
            },
        }

        const {data} = await axios.post(`${backendURL}/api/v1/auth/login`,{email,password},config);
        
        Cookies.set("access_token", data.access_token, {
            expires: 1/24,
            secure: true,
            sameSite: "Strict"
        });
        Cookies.set("refresh_token",data.refresh_token,{expires:7,secure:true,sameSite:"Strict"});
        return data;
    }
    catch(error){
        if(error.response && error.response.data.message){
            return rejectWithValue(error.response.data.message);
        }
        else{
           return rejectWithValue(error.message); 
        }
    }
})

export const registerUser = createAsyncThunk( 
    'auth/register',async({firstName,email,password},{rejectWithValue})=>{
    try{
        const config = {
            headers:{
                'Content-type':'application/json',
            },
        }

        const response = await axios.post(`${backendURL}/api/v1/users`,{name: firstName,email,password},config);
        return response.data;
    }
    catch(error){
        if(error.response && error.response.data.message){
            return rejectWithValue(error.response.data.message);
        }
        else{
           return rejectWithValue(error.message); 
        }
    }
})

export const fetchUserProfile = createAsyncThunk(
    'auth/fetchProfile',
    async (_, { rejectWithValue, dispatch }) => {
      try {
        let token = Cookies.get("access_token");
        
        // If no access_token but refresh_token exists, try refreshing
        if (!token) {
          const refresh_token = Cookies.get("refresh_token");
          if (refresh_token) {
            // Use safe refresh to prevent race conditions
            const refreshResult = await safeRefreshToken(dispatch);
            
            if (refreshtoken.fulfilled.match(refreshResult)) {
              token = Cookies.get("access_token");
              if (!token) {
                await dispatch(userLogout());
                return rejectWithValue("Session expired. Please login again.");
              }
            } else {
              await dispatch(userLogout());
              return rejectWithValue("Token refresh failed. Please login again.");
            }
          } else {
            await dispatch(userLogout());
            return rejectWithValue("No access or refresh token available.");
          }
        }

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, config);
        
        // Only set userInfo cookie if data has changed
        const existingUserInfo = Cookies.get("userInfo");
        if (existingUserInfo !== JSON.stringify(data)) {
          Cookies.set("userInfo",JSON.stringify(data),{expires:7,secure:true,sameSite:"Strict"});
        }
        
        return data;
      } catch (error) {
        if (error.response?.status === 401) {
          // If currently refreshing, wait for it to complete
          if (isRefreshing) {
            try {
              await refreshPromise;
              const new_access_token = Cookies.get("access_token");
              
              if (new_access_token) {
                const retryConfig = {
                  headers: {
                    Authorization: `Bearer ${new_access_token}`,
                  },
                };
                const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, retryConfig);
                
                const existingUserInfo = Cookies.get("userInfo");
                if (existingUserInfo !== JSON.stringify(data)) {
                  Cookies.set("userInfo",JSON.stringify(data),{expires:7,secure:true,sameSite:"Strict"});
                }
                
                return data;
              }
            } catch (refreshError) {
              await dispatch(userLogout());
              return rejectWithValue("Session expired. Please login again.");
            }
          }

          // Start new refresh if not already refreshing
          const refreshResult = await safeRefreshToken(dispatch);

          if (refreshtoken.fulfilled.match(refreshResult)) {
            const new_access_token = Cookies.get("access_token");

            if (!new_access_token) {
              await dispatch(userLogout());
              return rejectWithValue("Session expired. Please login again.");
            }

            try {
              const retryConfig = {
                headers: {
                  Authorization: `Bearer ${new_access_token}`,
                },
              };

              const { data } = await axios.get(`${backendURL}/api/v1/auth/profile`, retryConfig);
              
              const existingUserInfo = Cookies.get("userInfo");
              if (existingUserInfo !== JSON.stringify(data)) {
                Cookies.set("userInfo",JSON.stringify(data),{expires:7,secure:true,sameSite:"Strict"});
              }
              
              return data;
            } catch (retryError) {
              await dispatch(userLogout());
              return rejectWithValue("Retry failed. Please login again.");
            }
          } else {
            await dispatch(userLogout());
            return rejectWithValue("Token refresh failed. Please login again.");
          }
        }

        await dispatch(userLogout());
        return rejectWithValue(error.response?.data?.message || error.message);
      }
    }
)
  
export const refreshtoken = createAsyncThunk(
    'auth/refreshToken',
    async (_, { rejectWithValue }) => {
      try {
        const refresh_token = Cookies.get("refresh_token");
        if (!refresh_token) {
          // Clean up any stale tokens
          Cookies.remove("access_token");
          return rejectWithValue("No refresh token available");
        }
  
        const config = {
          headers: {
            'Content-type': 'application/json',
          },
        };
  
        const { data } = await axios.post(
          `${backendURL}/api/v1/auth/refresh-token`,
          { refreshToken: refresh_token },
          config
        );
  
        Cookies.set("access_token", data.access_token, {
          expires: 1 / 24,
          secure: true,
          sameSite: "Strict"
        });
        
        // Update refresh token if server provides a new one
        if (data.refresh_token) {
          Cookies.set("refresh_token", data.refresh_token, {
            expires: 7,
            secure: true,
            sameSite: "Strict"
          });
        }
  
        return data;
      } catch (error) {
        // Clean up tokens on refresh failure
        Cookies.remove("access_token");
        Cookies.remove("refresh_token");
        Cookies.remove("userInfo");
        
        return rejectWithValue(error.response?.data.message || error.message);
      }
    }
);

export const userLogout = createAsyncThunk(
    'auth/logout',async(_,{rejectWithValue})=>{
        try{
            // Reset global refresh state
            refreshPromise = null;
            isRefreshing = false;
            
            // Clear all auth-related cookies
            Cookies.remove("access_token");
            Cookies.remove("refresh_token");
            Cookies.remove("userInfo");
            
            return null;
        }
        catch(error){
            return rejectWithValue(error.response?.data.message || error.message);
        }
    }
)

// Utility function to check if we're currently refreshing (for external use)
export const getRefreshStatus = () => ({
  isRefreshing,
  refreshPromise
});