interface TermsLayoutProps {
  children: React.ReactNode;
}

const TermsLayout = ({ children }: TermsLayoutProps) => {
  return (
    <div className="flex justify-center">
      <div className="m-[30px] max-w-[1200px] border rounded-[10px] bg-white py-[20px] sm:py-[40px] px-[28px] sm:px-[40px]">
        {children}
      </div>
    </div>
  );
};

export default TermsLayout;
