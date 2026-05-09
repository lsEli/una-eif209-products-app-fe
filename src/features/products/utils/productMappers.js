export function productToForm(product) {
  return {
    name: product?.name ?? "",
    price: product?.basePrice ?? "",
    categoryId: product?.category?.id ? String(product.category.id) : "",
    tagIds: Array.isArray(product?.tags) ? product.tags.map((tag) => String(tag.id)) : [],
    manufacturer: product?.detail?.manufacturer ?? "",
    warrantyInfo: product?.detail?.warrantyInfo ?? "",
    description: product?.detail?.description ?? ""
  };
}

export function formToProductRequest(form) {
  return {
    name: form.name,
    price: Number(form.price),
    categoryId: form.categoryId ? Number(form.categoryId) : null,
    tagIds: form.tagIds.map((tagId) => Number(tagId)),
    manufacturer: form.manufacturer,
    warrantyInfo: form.warrantyInfo,
    description: form.description
  };
}

export function createEmptyProductForm() {
  return {
    name: "",
    price: "",
    categoryId: "",
    tagIds: [],
    manufacturer: "",
    warrantyInfo: "",
    description: ""
  };
}
