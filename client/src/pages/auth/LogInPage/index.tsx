import { Link } from "react-router-dom";
import LoginForm from "../../../components/forms/LoginForm.tsx";

const LoginPage = () => {
  return (
    <>
      <h2 className="mb-[10px] text-center">Log In</h2>
      <p className="text-center mb-[35px]">Sign into your account</p>

      <LoginForm />

      <p className="text-center text-black-500 mt-[20px]">
        Don’t have an account?{" "}
        <Link
          className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
          to="/signup"
        >
          Sign up
        </Link>
      </p>
    </>
  );
};

export default LoginPage;
