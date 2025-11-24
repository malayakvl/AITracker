import { Link } from "react-router-dom";
import SetNewPasswordForm from "../../../components/forms/SetNewPasswordForm.tsx";

const SetNewPasswordPage = () => {
  return (
    <>
      <h2 className="mb-[10px] text-center">Set new password</h2>
      <p className="text-center mb-[35px]">
        Your new password must be different from previously used passwords
      </p>
      <SetNewPasswordForm />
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

export default SetNewPasswordPage;
