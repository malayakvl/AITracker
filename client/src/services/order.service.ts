import { $authApi, $api } from "@lib/axios";
import type {
  IOrder,
  IOrderCreate,
} from "@/services/order.service.interfaces.ts";
import { BaseService } from "@/services/abstract/base.service.ts";
import type { IFindAll } from "@/services/abstract/base.service.interfaces.ts";

class OrderService extends BaseService<IOrder, IOrderCreate> {
  constructor() {
    super($authApi, "/load-orders");
  }

  async createForPublic(
    data: Omit<IOrderCreate, "dispatcherId" | "driverId">,
    trustedCarrierExternalId: string,
  ): Promise<IOrder> {
    const response = await $api.post<IOrder>(
      `public/${trustedCarrierExternalId}/load-orders/`,
      data,
    );
    return response.data;
  }

  async deleteForPublic(
    id: number,
    trustedCarrierExternalId: string,
  ): Promise<number> {
    const res = await $api.delete<{ id: number }>(
      `public/${trustedCarrierExternalId}/load-orders/${id}`,
    );
    return res.data.id;
  }

  async getAllByLoadId(loadId: number): Promise<IOrder[]> {
    const response = await $authApi.get<IOrder[]>(`/load-orders/${loadId}`);
    return response.data;
  }

  async findAndCountAll(
    loadId: number | string,
    params?: Record<string, any>,
  ): Promise<IFindAll<IOrder>> {
    const response = await $authApi.get<IFindAll<IOrder>>(
      `/load-orders/${loadId}/all`,
      { params },
    );
    return response.data;
  }

  async approveOrder(
    loadId: number,
    data?: { rateConfirmation: File },
  ): Promise<IOrder> {
    const formData = new FormData();
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        }
      });
    }
    const response = await $authApi.post<IOrder>(
      `/load-orders/${loadId}/approve`,
      formData,
      {
        ...(data && { headers: { "Content-Type": "multipart/form-data" } }),
      },
    );
    return response.data;
  }

  async setArchivedOrder(orderId: number): Promise<IOrder> {
    const response = await $authApi.post<IOrder>(
      `/load-orders/${orderId}/archived`,
    );
    return response.data;
  }
}
export default new OrderService();
