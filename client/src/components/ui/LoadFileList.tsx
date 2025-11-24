import React from "react";
import File from "./File";
import type { ILoadFile } from "@/services/loads.service.interfaces.ts";

interface LoadFileListProps {
  files: ILoadFile[];
}

const LoadFileList: React.FC<LoadFileListProps> = ({ files }) => {
  if (!files?.length) {
    return <p className="text-gray-500 text-sm">Нет файлов</p>;
  }

  return (
    <div className="space-y-2">
      {files.map((file) => (
        <File key={file.file_id} item={file} />
      ))}
    </div>
  );
};

export default LoadFileList;
