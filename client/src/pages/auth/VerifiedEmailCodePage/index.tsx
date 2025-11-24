import { toast } from "react-toastify";
import VerifiedEmailCodeForm from "@components/forms/VerifiedEmailCodeForm.tsx";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import authService from "@/services/auth.service.ts";

const VerifiedEmailCodePage = () => {
  const email = localStorage.getItem("email") || "";

  const sendCode = async () => {
    try {
      await authService.codeResend({ email });
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  return (
    <>
      <h2 className="mb-[10px] text-center">Verify your email</h2>
      <p className="text-center mb-[35px]">
        We sent a verification code to{" "}
        <span className="outline-transparent text-primary-500 transition-colors duration-300">
          {email}
        </span>
      </p>

      <VerifiedEmailCodeForm />

      <p className="text-center text-black-500 mt-[20px]">
        Didn’t receive the email?{" "}
        <button
          className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer"
          onClick={sendCode}
        >
          Click to resend
        </button>
      </p>
    </>
  );
};

export default VerifiedEmailCodePage;
