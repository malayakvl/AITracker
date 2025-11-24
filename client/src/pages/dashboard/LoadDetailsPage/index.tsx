import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import loadsService from "@/services/loads.service.ts";
import type { ILoads } from "@/services/loads.service.interfaces.ts";
import { useParams, useNavigate, generatePath } from "react-router-dom";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { LeftArrowIcon } from "@components/icons/LeftArrowIcon.tsx";
import { UserCard } from "@components/ui/UserCard.tsx";
import { type Coordinates, Map } from "@components/ui/Map.tsx";
import {
  LOAD_STATUS_BADGE_VARIANT,
  LOAD_STATUS_LABELS_BY_VALUE,
  LOAD_STATUSES,
} from "@/consts/statuses.const.ts";
import { Badge } from "@components/ui/Badge.tsx";
import { TabLoadDetails } from "@components/LoadDetailsPage/TabLoadDetails.tsx";
import AsideBar from "@components/LoadDetailsPage/AsideBar.tsx";
import { useAppSelector } from "@/store/hooks.ts";
import { ROLES } from "@/consts/roles.const.ts";
import ModalPanel from "@components/ui/ModalPanel.tsx";
import { OrderForm, type OrderFormData } from "@components/forms/OrderForm.tsx";
import orderService from "@/services/order.service.ts";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { ConfirmPanel } from "@components/ui/ConfirmPanel.tsx";
import {
  AddStatusForm,
  type AddStatusFormData,
} from "@components/forms/AddStatusForm.tsx";
import loadStatusLogsService from "@/services/loadStatusLogs.service.ts";
import LoadCommentsList from "@components/ui/LoadComments.tsx";
import { ROUTES } from "@/consts/routes.const.ts";
import { MyCheckV2Icon } from "@components/icons/CheckV2.tsx";
import { CloseIcon } from "@components/icons/Close.tsx";

interface LoadDetailsPageProps {
  isPublic?: boolean;
}

const LoadDetailsPage = ({ isPublic = false }: LoadDetailsPageProps) => {
  const user = useAppSelector((state) => state.user.user);
  const [activeModal, setActiveModal] = useState<boolean>(false);
  const [activeAddStatusModal, setActiveAddStatusModal] =
    useState<boolean>(false);
  const [isDeletePanelOpen, setIsDeletePanelOpen] = useState<boolean>(false);
  const { id, trustedCarrierExternalId } = useParams();
  const [load, setLoad] = useState<ILoads>();
  const [origin, setOrigin] = useState<Coordinates>();
  const [destination, setDestination] = useState<Coordinates>();
  const [waypoints, setWaypoints] =
    useState<Array<google.maps.DirectionsWaypoint>>();
  const navigate = useNavigate();

  const clickBack = () => {
    if (isPublic && trustedCarrierExternalId) {
      const fullPath = generatePath(ROUTES.TRUSTED_CARRIER_LOADS, {
        trustedCarrierExternalId,
      });

      navigate("/" + fullPath, { replace: false });
    } else {
      navigate(-1);
    }
  };

  const fetchLoad = async () => {
    if (!id) return;
    try {
      const res =
        isPublic && trustedCarrierExternalId
          ? await loadsService.getOneForPublic(+id, trustedCarrierExternalId)
          : await loadsService.getOne(id);

      if (!res) return;

      setLoad(res);
      setOrigin({ lat: +res.pickUpLat, lng: +res.pickUpLng });
      setDestination({ lat: +res.deliveryLat, lng: +res.deliveryLng });
      setWaypoints(
        res.stops.map((stop) => ({
          location: stop,
          stopover: true,
        })),
      );
    } catch (error) {
      toast.error(error as string, {
        autoClose: 3000,
      });
    }
  };

  useEffect(() => {
    fetchLoad();
  }, [id]);

  const closeModal = () => {
    setActiveModal(false);
  };

  const closeAddStatusModal = () => {
    setActiveAddStatusModal(false);
  };

  const handleAddStatusForm = async (data: AddStatusFormData) => {
    if (!load || !trustedCarrierExternalId) return;
    try {
      await loadStatusLogsService.createForPublic(
        {
          loadId: load.id,
          status: data.status,
        },
        trustedCarrierExternalId,
      );
      await fetchLoad();
      toast.success("Status add successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    } finally {
      closeAddStatusModal();
    }
  };

  const handleForm = async (data: OrderFormData) => {
    try {
      if (!trustedCarrierExternalId) return;
      await orderService.createForPublic(
        {
          loadId: load!.id,
          brokerId: load!.brokerId,
          cost: data.cost,
          comment: data.comment,
        },
        trustedCarrierExternalId,
      );
      await fetchLoad();
      toast.success("Offer created successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    } finally {
      closeModal();
    }
  };

  const deleteOrder = async (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsDeletePanelOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (
      !trustedCarrierExternalId ||
      !load ||
      !load.orders ||
      !load.orders.length
    )
      return;
    try {
      await orderService.deleteForPublic(
        load.orders[0].id,
        trustedCarrierExternalId,
      );
      await fetchLoad();
      toast.success("Load offer deleted successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const canShowComments =
    // кейс 1: паблик (trustedCarrier)
    Boolean(
      load?.trustedCarrierId &&
        load.orders?.length &&
        load.trustedCarrierId === load.orders[0].trustedCarrierId,
    ) ||
    // кейс 2: брокер
    Boolean(
      user?.roles.includes(ROLES.BROKER) &&
        load?.brokerId === user?.id &&
        load?.trustedCarrierId,
    );

  return (
    <>
      {load && (
        <div className="flex items-start flex-col lg:flex-row">
          <div className="border rounded-[10px] p-[32px] bg-white w-full lg:w-[65%] lg:mr-[25px] lg:mb-0 mb-[25px]">
            <div className="flex items-center justify-between mb-[25px]">
              <span>
                {(!isPublic ||
                  (isPublic && load.status !== LOAD_STATUSES.AVAILABLE)) && (
                  <BaseButton
                    size="xs"
                    variant="grey"
                    className="mr-[20px]"
                    onClick={clickBack}
                    round="rounded"
                  >
                    <IconCustom icon={LeftArrowIcon} size={20} />
                  </BaseButton>
                )}
                <span className="font-medium text-lg">ID#{load.loadId}</span>
              </span>
              <span>
                <Badge variant={LOAD_STATUS_BADGE_VARIANT[load.status]}>
                  {LOAD_STATUS_LABELS_BY_VALUE[load.status] ||
                    load.status ||
                    "Unknown"}
                </Badge>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-[15px] mb-[25px]">
              <UserCard
                firstName={load.customerFirstName}
                lastName={load.customerLastName}
                phone={load.customerPhone}
                role="client"
              />
              {load.dispatcherId && user?.roles.includes(ROLES.BROKER) && (
                <UserCard
                  firstName={load.dispatcher.firstName}
                  lastName={load.dispatcher.lastName}
                  phone={load.dispatcher.phone}
                  avatar={load.dispatcher.avatar}
                  role="dispatcher"
                />
              )}
              {load.driver &&
                [ROLES.DISPATCHER, ROLES.ADMIN].some((role) =>
                  user?.roles.includes(role),
                ) && (
                  <UserCard
                    firstName={load.driver.firstName}
                    lastName={load.driver.lastName}
                    phone={load.driver.phone}
                    avatar={load.driver.avatar}
                    role="driver"
                  />
                )}
              {load.trustedCarrie &&
                load.orders &&
                load.orders.length > 0 &&
                load.trustedCarrierId === load.orders[0].trustedCarrierId && (
                  <UserCard
                    firstName={load.trustedCarrie.firstName}
                    lastName={load.trustedCarrie.lastName}
                    phone={load.trustedCarrie.phone}
                    role="Trusted Carrier"
                  />
                )}
            </div>
            {origin && destination && waypoints && (
              <div className="mb-[25px]">
                <Map
                  origin={origin}
                  destination={destination}
                  waypoints={waypoints}
                />
              </div>
            )}
            <div>
              <TabLoadDetails load={load} />
            </div>
          </div>
          <div className="border rounded-[10px] p-[32px] bg-white w-full lg:w-[35%]">
            <AsideBar load={load} />
            {isPublic && (
              <>
                {load.orders &&
                  load.orders.length > 0 &&
                  load.trustedCarrierId === load.orders[0].trustedCarrierId && (
                    <>
                      <div className="flex items-center mb-[20px]">
                        <IconCustom
                          icon={MyCheckV2Icon}
                          className="h-[34px] w-[34px] flex justify-around items-center rounded-full bg-success-200 mr-[10px]"
                        />
                        Won
                      </div>
                      <BaseButton
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveAddStatusModal(true);
                        }}
                        variant="primary-outline"
                        size="sm"
                      >
                        Add status
                      </BaseButton>
                    </>
                  )}
                {(!load.orders || load.orders.length === 0) &&
                  load.status !== LOAD_STATUSES.AVAILABLE &&
                  load.trustedCarrierId && (
                    <div className="flex items-center">
                      <IconCustom
                        icon={CloseIcon}
                        className="h-[34px] w-[34px] flex justify-around items-center rounded-full bg-warning-300 mr-[10px]"
                      />
                      Lost
                    </div>
                  )}
                {(!load.orders || load.orders.length === 0) &&
                  load.status === LOAD_STATUSES.AVAILABLE && (
                    <BaseButton
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveModal(true);
                      }}
                      variant="primary-outline"
                      size="sm"
                    >
                      Quote
                    </BaseButton>
                  )}
                {load.orders &&
                  load.orders.length > 0 &&
                  load.trustedCarrierId !== load.orders[0].trustedCarrierId && (
                    <BaseButton
                      variant="danger"
                      size="sm"
                      onClick={(event) => deleteOrder(event)}
                    >
                      Remove Offer
                    </BaseButton>
                  )}
              </>
            )}
            {canShowComments && (
              <div className="mt-[25px]">
                <LoadCommentsList
                  loadId={load.id}
                  isShowForm={!!trustedCarrierExternalId}
                  trustedCarrierExternalId={trustedCarrierExternalId}
                />
              </div>
            )}
            <ModalPanel
              active={activeModal}
              setIsActive={setActiveModal}
              manipulateOverlay={false}
            >
              <OrderForm onCancel={closeModal} onSubmit={handleForm} />
            </ModalPanel>
            <ModalPanel
              active={activeAddStatusModal}
              setIsActive={setActiveAddStatusModal}
              manipulateOverlay={false}
            >
              <AddStatusForm
                onCancel={closeAddStatusModal}
                onSubmit={handleAddStatusForm}
              />
            </ModalPanel>
            <ConfirmPanel
              isActive={isDeletePanelOpen}
              setIsActive={setIsDeletePanelOpen}
              onConfirm={handleConfirmDelete}
              text="Delete offer?"
              subText="Are you sure you want to delete this offer?"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default LoadDetailsPage;
