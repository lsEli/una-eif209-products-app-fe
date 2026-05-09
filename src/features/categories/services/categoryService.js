import { apiRequest } from "../../../shared/api/apiClient.js";

export function findAllCategories() {
  return apiRequest("/api/categories");
}

export function createCategory(category) {
  return apiRequest("/api/categories", {
    method: "POST",
    body: category
  });
}
