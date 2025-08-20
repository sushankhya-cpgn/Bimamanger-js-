import * as yup from "yup"

export const loginFormSchema = yup.object.shape({
    emailAddress:yup.string().email("Invalid Email Address").required("Email is required"),
    password: yup.string().required("Password is reuired")
})