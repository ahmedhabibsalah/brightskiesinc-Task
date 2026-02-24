import axios from "axios";
import type { FeatureFlag } from "../types/featureFlag";

const API_BASE_URL = "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const featureFlagService = {
  async fetchFeatureFlags(): Promise<FeatureFlag[]> {
    try {
      const response = await api.get<FeatureFlag[]>("/feature-flags");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.data?.message || "Failed to fetch feature flags",
          error.response?.status,
        );
      }
      throw new ApiError("An unexpected error occurred");
    }
  },

  async toggleFeatureFlag(id: string, enabled: boolean): Promise<FeatureFlag> {
    try {
      const response = await api.patch<FeatureFlag>(`/feature-flags/${id}`, {
        enabled,
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new ApiError(
          error.response?.data?.message || "Failed to toggle feature flag",
          error.response?.status,
        );
      }
      throw new ApiError("An unexpected error occurred");
    }
  },
};
