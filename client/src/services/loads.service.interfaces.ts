import type { LoadStatusType } from "@/consts/statuses.const.ts";
import type { Coordinates } from "@components/ui/Map.tsx";
import type { IOrder } from "@/services/order.service.interfaces.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import type { TruckTypeValue } from "@/consts/truckTypes.const.ts";

export interface IFile {
  id: number;
  path: string;
}

export interface ILoadFile {
  fileType: string;
  file_id: number;
  file: IFile;
}

interface IStatusLogs {
  status: LoadStatusType;
  createdAt: string;
}

interface IStop {
  address?: string;
  lat?: number;
  lng?: number;
}

export interface ILoads {
  id: number;
  isAlert: boolean;
  commodity: string;
  rate: number;
  mileage: number;
  weight: number;
  height: number;
  length: number;
  brokerId: number;
  pickUpLocation: string;
  pickUpPolitical: string;
  pickUpCity: string;
  pickUpLat: number;
  pickUpLng: number;
  pickUpDate: string;
  pickUpAppointment: boolean;
  pickUpNote: string;
  deliveryLocation: string;
  deliveryPolitical: string;
  deliveryCity: string;
  deliveryLat: number;
  deliveryLng: number;
  deliveryDate: string;
  deliveryAppointment: boolean;
  deliveryNote: string;
  customerFirstName: string;
  customerLastName: string;
  customerPhone: string;
  stops: Array<Coordinates>;
  expenses: number;
  notes: string;
  status: LoadStatusType;
  statusLogs: IStatusLogs[];
  loadId: string;
  updatedAt: string;
  createdAt: string;
  truckType: TruckTypeValue;
  orders?: IOrder[];
  dispatcher: IUser;
  dispatcherId: number;
  trustedCarrierId: number;
  broker?: IUser;
  driver?: IUser;
  trustedCarrie?: IUser;
  loadFiles?: ILoadFile[];
}

export interface ILoadCreate {
  status?: LoadStatusType;
  rate?: string;
  mileage?: string;
  commodity?: string;
  weight?: string;
  height?: string;
  length?: string;
  pickUpLocation?: string;
  pickUpLat?: number;
  pickUpLng?: number;
  pickUpCity?: string;
  pickUpPolitical?: string;
  pickUpDate?: string;
  pickUpAppointment?: boolean;
  pickUpNote?: string;
  deliveryLocation?: string;
  deliveryLat?: number;
  deliveryLng?: number;
  deliveryCity?: string;
  deliveryPolitical?: string;
  deliveryDate?: string;
  deliveryAppointment?: boolean;
  deliveryNote?: string;
  expenses?: string;
  notes?: string;
  isAlert?: boolean;
  customerFirstName?: string;
  customerLastName?: string;
  customerPhone?: string;
  truckType?: string;
  stops?: Array<IStop>;
  brokerId?: number | null;
  trustedCarriers?: number[];
}
