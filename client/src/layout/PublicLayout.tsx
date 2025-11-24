interface PublicLayoutProps {
  children: React.ReactNode;
}

const PublicLayout = ({ children }: PublicLayoutProps) => {
  return (
    <div className="mt-[30px] border rounded-[10px] bg-white py-[20px] sm:py-[40px] px-[28px] sm:px-[40px]">
      {children}
    </div>
  );
};

export default PublicLayout;
