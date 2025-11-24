import React, { useState } from "react";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import { SummaryLoadDetails } from "@components/LoadDetailsPage/SummaryLoadDetails.tsx";
import LoadFileList from "@components/ui/LoadFileList.tsx";

const tabItems = [
  { id: "summary", label: "Summary" },
  { id: "photos", label: "Documents" },
];

interface TabLoadDetailsProps {
  load: ILoads;
  showPhotos?: boolean;
}

export const TabLoadDetails: React.FC<TabLoadDetailsProps> = ({
  load,
  showPhotos = true,
}) => {
  const [activeTab, setActiveTab] = useState<string>("summary");

  return (
    <>
      {showPhotos && (
        <div className="grid grid-cols-2 mb-[25px]">
          {tabItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-sm p-[15px] text-center font-medium cursor-pointer transition-colors ease-in-out border-b 
          ${activeTab === item.id ? "text-primary-500 border-b-primary-500" : "hover:text-primary-500 hover:border-b-primary-500 border-b-gray-800 text-gray-200"}`}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
      <div>
        {activeTab === "summary" && <SummaryLoadDetails load={load} />}
        {activeTab === "photos" && showPhotos && (
          <div>
            {load.loadFiles && load.loadFiles.length > 0 && (
              <LoadFileList files={load.loadFiles} />
            )}
          </div>
        )}
      </div>
    </>
  );
};
