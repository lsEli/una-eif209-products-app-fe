import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError, detailsToFieldErrors, getFriendlyErrorMessage } from "../../../shared/api/apiError.js";
import { Alert } from "../../../shared/components/Alert.jsx";
import { Loading } from "../../../shared/components/Loading.jsx";
import { findAllCategories } from "../../categories/services/categoryService.js";
import { findAllTags } from "../../tags/services/tagService.js";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { ProductForm } from "../components/ProductForm.jsx";
import { createProduct, findProductById, updateProduct } from "../services/productService.js";
import { createEmptyProductForm, formToProductRequest, productToForm } from "../utils/productMappers.js";

export function ProductFormPage({ mode }) {
  const isEdit = mode === "edit";
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [form, setForm] = useState(createEmptyProductForm);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalErrors, setGeneralErrors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadFormData() {
      setLoading(true);
      setError("");

      try {
        const requests = [findAllCategories(), findAllTags()];

        if (isEdit) {
          requests.push(findProductById(id));
        }

        const [categoriesData, tagsData, productData] = await Promise.all(requests);

        if (ignore) return;

        setCategories(categoriesData ?? []);
        setTags(tagsData ?? []);

        if (isEdit) {
          setForm(productToForm(productData));
        } else {
          setForm(createEmptyProductForm());
        }
      } catch (apiError) {
        if (apiError instanceof ApiError && apiError.status === 401) {
          logout();
          navigate("/session-expired", { replace: true });
          return;
        }

        if (apiError instanceof ApiError && apiError.status === 403) {
          navigate("/access-denied", { replace: true });
          return;
        }

        if (!ignore) setError(getFriendlyErrorMessage(apiError));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadFormData();

    return () => {
      ignore = true;
    };
  }, [id, isEdit, logout, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFieldErrors({});
    setGeneralErrors([]);

    try {
      const request = formToProductRequest(form);
      const savedProduct = isEdit ? await updateProduct(id, request) : await createProduct(request);
      navigate(isEdit ? `/products/${savedProduct.id}` : "/products", { replace: true });
    } catch (apiError) {
      if (apiError instanceof ApiError && apiError.status === 401) {
        logout();
        navigate("/session-expired", { replace: true });
        return;
      }

      if (apiError instanceof ApiError && apiError.status === 403) {
        navigate("/access-denied", { replace: true });
        return;
      }

      if (apiError instanceof ApiError && apiError.details.length > 0) {
        setFieldErrors(detailsToFieldErrors(apiError.details));
        setGeneralErrors(apiError.details);
      }

      setError(getFriendlyErrorMessage(apiError));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="container">
        <Loading message="Cargando formulario..." />
      </main>
    );
  }

  if (error && !saving && categories.length === 0 && tags.length === 0) {
    return (
      <main className="container">
        <section className="card">
          <h1>{isEdit ? "Editar producto" : "Nuevo producto"}</h1>
          <Alert type="error">{error}</Alert>
          <Link className="btn btn-secondary" to="/products">
            Volver a productos
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>{isEdit ? "Editar producto" : "Nuevo producto"}</h1>
        <Link className="btn btn-secondary" to="/products">
          Volver
        </Link>
      </header>

      <Alert type="error">{error}</Alert>

      <ProductForm
        form={form}
        categories={categories}
        tags={tags}
        fieldErrors={fieldErrors}
        generalErrors={generalErrors}
        isEdit={isEdit}
        saving={saving}
        onChange={setForm}
        onSubmit={handleSubmit}
        onCancel={() => navigate(isEdit ? `/products/${id}` : "/products")}
      />
    </main>
  );
}
