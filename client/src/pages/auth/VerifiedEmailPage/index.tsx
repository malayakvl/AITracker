import { Link } from "react-router-dom";
import VerifiedEmailForm from "../../../components/forms/VerifiedEmailForm.tsx";

const VerifiedEmailPage = () => {
  const email = localStorage.getItem("email") || "";

  return (
    <>
      <h2 className="mb-[10px] text-center">Verify your email</h2>
      <p className="text-center mb-[35px]">
        We sent a verification code to{" "}
        <span className="outline-transparent text-primary-500 transition-colors duration-300">
          {email}
        </span>
      </p>

      <VerifiedEmailForm />

      <p className="text-center text-black-500 mt-[20px]">
        Didn’t receive the email?{" "}
        <Link
          className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
          to="/login"
        >
          Click to resend
        </Link>
      </p>
    </>
  );
};

export default VerifiedEmailPage;
