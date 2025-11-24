// File.tsx
import React from "react";
import type { ILoadFile } from "@/services/loads.service.interfaces.ts";

interface FileProps {
  item: ILoadFile;
}

const File: React.FC<FileProps> = ({ item }) => {
  const { fileType, file } = item;

  const extension =
    file.path.split(".").pop()?.split("?")[0]?.toLowerCase() || "";

  const isImage = ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(
    extension,
  );

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg shadow-sm bg-white">
      <div className="w-12 h-12 flex items-center justify-center border rounded-md bg-gray-100 overflow-hidden">
        {isImage ? (
          <img
            src={file.path}
            alt={fileType}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-500 text-xs font-semibold">FILE</span>
        )}
      </div>

      <div className="flex-1">
        <span className="block text-sm font-medium text-gray-700 capitalize">
          {fileType.replace("_", " ")}
        </span>
        <span className="text-xs text-gray-500">.{extension}</span>
      </div>

      <a
        href={file.path}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 text-sm font-medium hover:underline"
      >
        Download
      </a>
    </div>
  );
};

export default File;
