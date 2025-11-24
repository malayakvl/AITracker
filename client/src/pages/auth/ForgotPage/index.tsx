import { Link } from "react-router-dom";
import ForgotForm from "../../../components/forms/ForgotForm.tsx";

const ForgotPage = () => {
  return (
    <>
      <h2 className="mb-[10px] text-center">Forgot password?</h2>
      <p className="text-center mb-[35px]">
        No worries, we’ll send you reset instructions
      </p>
      <ForgotForm />
      <p className="text-center text-black-500 mt-[20px]">
        Remember your password?{" "}
        <Link
          className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
          to="/login"
        >
          Back to Log In
        </Link>
      </p>
    </>
  );
};

export default ForgotPage;
