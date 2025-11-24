interface InfoBoxCellProps {
  title: string | number;
  value?: string | number;
  className?: string;
}

const InfoBoxCell = ({ title, value, className }: InfoBoxCellProps) => {
  return (
    <div className={`flex flex-col ${className || ""}`}>
      <span className="text-sm">{title}</span>
      {value && <span className="text-caption text-gray-500">{value}</span>}
    </div>
  );
};

export default InfoBoxCell;
