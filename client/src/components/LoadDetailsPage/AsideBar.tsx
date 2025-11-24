import type { ILoads } from "@/services/loads.service.interfaces.ts";
import LoadStatusLogs from "@components/LoadDetailsPage/LoadStatusLogs.tsx";
import { CompanyList } from "@components/ui/CompaniesCardList/CompanyList.tsx";
import { LOAD_STATUSES } from "@/consts/statuses.const.ts";
import { useAppSelector } from "@/store/hooks.ts";
import { ROLES } from "@/consts/roles.const.ts";

interface AsideBarProps {
  load: ILoads;
}

const AsideBar = ({ load }: AsideBarProps) => {
  const user = useAppSelector((state) => state.user.user);

  return (
    <>
      <h6 className="font-medium mb-4">History Timeline</h6>
      <div>
        <LoadStatusLogs load={load} />
        {user?.roles.includes(ROLES.BROKER) &&
          load.status === LOAD_STATUSES.AVAILABLE && (
            <div>
              <CompanyList loadId={load.id} />
            </div>
          )}
      </div>
    </>
  );
};

export default AsideBar;
