import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile, userLogin } from "../features/user/authActions";
import { useNavigate } from "react-router-dom";
import TextFieldComponent from "../components/Fields/TextFieldComponent";
import CheckboxField from "../components/Fields/CheckBoxField";

export default function LoginPage() {
  const dispatch = useDispatch();
  const { loading, userInfo, access_token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitForm = (data) => {
    dispatch(userLogin(data));
  };

  useEffect(() => {
    if (access_token && Object.keys(userInfo).length > 0) {
      navigate("/", { replace: true });
    }
    if(access_token && Object.keys(userInfo).length === 0 ){
      console.log("im here")
      dispatch(fetchUserProfile());
    }
  }, [access_token, navigate, userInfo]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <div className="flex justify-center mb-4">
          <div className="bg-indigo-100 p-3 rounded-full">
            <svg
              className="w-6 h-6 text-indigo-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v2H4V6zm0 4h16v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-1 text-gray-800">SecureBank</h2>
        <p className="text-sm text-center text-gray-500 mb-6">Access your account securely</p>

        <form className="space-y-4" onSubmit={handleSubmit(submitForm)}>
          {/* Email Field */}
          <div>
            <TextFieldComponent  type="email" label="Email" name="email" placeholder="youremail@salico.com" register={register} required/>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <div className="relative mt-1">
                <TextFieldComponent
                  type="password"
                  name="password"
                  label="Password"
                  placeholder="••••••••"
                  register={register} 
                  required
                />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
              >
             
              </div>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Remember + Reset password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <CheckboxField label="Remember this device"/>
            </label>
            <a href="#" className="text-sm text-indigo-600 hover:underline">
              Reset password
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none"
            disabled={loading}
          >
            {loading ? "Loading..." : "Sign In"}
          </button>

          {/* Security Note */}
          <div className="mt-4 text-sm text-green-600 flex items-center justify-center bg-green-50 p-2 rounded">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 11v6m0-12h.01M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9 4.03 9 9 9z"
              />
            </svg>
            Your connection is secured with 256-bit SSL encryption
          </div>
        </form>
      </div>
    </div>
  );
}
