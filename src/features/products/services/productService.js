import { apiRequest } from "../../../shared/api/apiClient.js";

export function findAllProducts() {
  return apiRequest("/api/products");
}

export function searchProductsByName(name) {
  const params = new URLSearchParams({ name });
  return apiRequest(`/api/products/search?${params.toString()}`);
}

export function findProductById(id) {
  return apiRequest(`/api/products/${id}`);
}

export function createProduct(product) {
  return apiRequest("/api/products", {
    method: "POST",
    body: product
  });
}

export function updateProduct(id, product) {
  return apiRequest(`/api/products/${id}`, {
    method: "PUT",
    body: product
  });
}

export function deleteProduct(id) {
  return apiRequest(`/api/products/${id}`, {
    method: "DELETE"
  });
}

export function changeProductActiveStatus(id, value) {
  const params = new URLSearchParams({ value: String(value) });
  return apiRequest(`/api/products/${id}/active?${params.toString()}`, {
    method: "PATCH"
  });
}
