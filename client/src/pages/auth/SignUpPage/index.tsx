import { Link } from "react-router-dom";
import RegisterForm from "../../../components/forms/RegistrationForm.tsx";

const SignUpPage = () => {
  return (
    <>
      <h2 className="mb-[10px] text-center">Sign up account</h2>
      <p className="text-center mb-[35px]">
        Enter your personal data to create account
      </p>

      <RegisterForm />

      <p className="text-center text-black-500 mt-[20px]">
        Already have an account?{" "}
        <Link
          className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
          to="/login"
        >
          Log in
        </Link>
      </p>
    </>
  );
};

export default SignUpPage;
