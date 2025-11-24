import React from "react";
import CustomLogo from "./CustomLogo.tsx";

type FormProps = {
  children: React.ReactNode;
  className?: string;
};

const FormContainer: React.FC<FormProps> = ({ children }) => {
  return (
    <div className="flex justify-center items-center min-h-screen py-[60px]">
      <div className="w-[480px] sm:max-m-[480px]">
        <CustomLogo />
        <div className="mt-[30px] border rounded-[10px] bg-white py-[20px] sm:py-[40px] px-[28px] sm:px-[40px]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default FormContainer;
