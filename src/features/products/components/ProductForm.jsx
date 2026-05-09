import { FormErrors } from "../../../shared/components/FormErrors.jsx";

export function ProductForm({
  form,
  categories = [],
  tags = [],
  fieldErrors = {},
  generalErrors = [],
  isEdit = false,
  saving = false,
  onChange,
  onSubmit,
  onCancel
}) {
  function handleInputChange(event) {
    const { name, value } = event.target;
    onChange({ ...form, [name]: value });
  }

  function handleTagChange(event) {
    const { value, checked } = event.target;
    const currentTagIds = new Set(form.tagIds);

    if (checked) {
      currentTagIds.add(value);
    } else {
      currentTagIds.delete(value);
    }

    onChange({ ...form, tagIds: Array.from(currentTagIds) });
  }

  return (
    <section className="card">
      <FormErrors details={generalErrors} />

      <form className="form-layout" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="name">Nombre</label>
          <input id="name" type="text" name="name" value={form.name} onChange={handleInputChange} />
          {fieldErrors.name && <small className="error">{fieldErrors.name}</small>}
        </div>

        <div className="field">
          <label htmlFor="price">Precio</label>
          <input
            id="price"
            type="number"
            step="0.01"
            name="price"
            value={form.price}
            onChange={handleInputChange}
          />
          {fieldErrors.price && <small className="error">{fieldErrors.price}</small>}
        </div>

        <div className="field">
          <label htmlFor="categoryId">Categoría</label>
          <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleInputChange}>
            <option value="">Seleccione una categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {fieldErrors.categoryId && <small className="error">{fieldErrors.categoryId}</small>}
        </div>

        <div className="field">
          <label>Etiquetas</label>
          <div className="checkbox-group">
            {tags.length === 0 && <span className="muted">No hay etiquetas registradas.</span>}
            {tags.map((tag) => (
              <label key={tag.id} className="check">
                <input
                  type="checkbox"
                  value={tag.id}
                  checked={form.tagIds.includes(String(tag.id))}
                  onChange={handleTagChange}
                />
                <span>{tag.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="manufacturer">Fabricante</label>
          <input
            id="manufacturer"
            type="text"
            name="manufacturer"
            value={form.manufacturer}
            onChange={handleInputChange}
          />
        </div>

        <div className="field">
          <label htmlFor="warrantyInfo">Garantía</label>
          <input
            id="warrantyInfo"
            type="text"
            name="warrantyInfo"
            value={form.warrantyInfo}
            onChange={handleInputChange}
          />
        </div>

        <div className="field">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleInputChange}
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Guardando..." : isEdit ? "Actualizar" : "Crear"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
