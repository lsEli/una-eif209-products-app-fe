import { apiRequest } from "../../../shared/api/apiClient.js";

export function findAllTags() {
  return apiRequest("/api/tags");
}

export function createTag(tag) {
  return apiRequest("/api/tags", {
    method: "POST",
    body: tag
  });
}
