"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Category, ProductListItem, User } from "@/types";
import ManageInventory from "@/components/ManageInventory";
import ManageHomepage from "@/components/ManageHomepage";
import ManageCustomers from "@/components/ManageCustomers";
import MediaPickerModal from "@/components/MediaPickerModal";
import ManagePagesCMS from "@/components/ManagePagesCMS";
import ManageOrders from "@/components/ManageOrders";

export default function AdminPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loadError, setLoadError] = useState("");

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductListItem[]>([]);

  const [activeTab, setActiveTab] = useState<"add" | "manage" | "cms" | "customers" | "pages_cms" | "orders">("orders");

  const loadData = () => {
    Promise.all([api.listCategories(), api.getProducts(undefined, true)])
      .then(([categoryResults, productResults]) => {
        setCategories(categoryResults);
        setProducts(productResults);
        setLoadError("");
      })
      .catch((err) => {
        setLoadError(err instanceof ApiError ? err.message : "Failed to load admin data");
      });
  };

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    api
      .getMe()
      .then((user) => {
        if (!user.is_admin) {
          setAllowed(false);
        } else {
          setAllowed(true);
          setCurrentUser(user as unknown as User);
          loadData();
        }
      })
      .catch(() => setAllowed(false))
      .finally(() => setChecking(false));
  }, [router]);

  if (checking) {
    return <p className="py-16 text-sm text-muted">Checking access...</p>;
  }

  if (!allowed) {
    return <p className="py-16 text-sm text-muted">Admin access required.</p>;
  }

  return (
    <div className="py-10 pb-24 max-w-2xl space-y-12">
      <div>
        <h1 className="font-display text-4xl mb-6">ADMIN DASHBOARD</h1>
        
        <div className="flex gap-8 border-b border-line mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <button 
            onClick={() => setActiveTab("manage")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "manage" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            MANAGE INVENTORY
          </button>
          <button 
            onClick={() => setActiveTab("add")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "add" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            ADD NEW
          </button>
          <button 
            onClick={() => setActiveTab("cms")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "cms" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            HOMEPAGE CMS
          </button>
          <button 
            onClick={() => setActiveTab("pages_cms")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "pages_cms" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            PAGES CMS
          </button>
          <button 
            onClick={() => setActiveTab("customers")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "customers" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            CUSTOMERS
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === "orders" ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
          >
            ORDERS
          </button>
        </div>

        {loadError ? <p className="text-sm text-red-700 mt-3">{loadError}</p> : null}
      </div>

      {activeTab === "add" ? (
        <div className="space-y-16">
          <CategoryForm onCreated={(c) => setCategories((prev) => [...prev, c])} />
          <ProductForm
            categories={categories}
            onCreated={(p: any) =>
              setProducts((prev) => [
                ...prev,
                {
                  id: p.id,
                  name: p.name,
                  slug: p.slug,
                  base_price: p.base_price,
                  is_active: p.is_active,
                  category_id: p.category_id,
                  category_name: categories.find((category) => category.id === p.category_id)?.name ?? null,
                  image_url: p.variants?.[0]?.image_url ?? null,
                },
              ])
            }
          />
          <VariantForm products={products} />
        </div>
      ) : activeTab === "manage" ? (
        <ManageInventory categories={categories} products={products} refresh={loadData} />
      ) : activeTab === "cms" ? (
        <ManageHomepage />
      ) : activeTab === "pages_cms" ? (
        <ManagePagesCMS />
      ) : activeTab === "orders" ? (
        <ManageOrders />
      ) : (
        <ManageCustomers currentUser={currentUser} />
      )}
    </div>
  );
}

function CategoryForm({ onCreated }: { onCreated: (c: Category) => void }) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    setSuccess("");
    try {
      const category = await api.createCategory({ name, slug });
      onCreated(category);
      setName("");
      setSlug("");
      setStatus("idle");
      setSuccess("Category created.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create category");
      setStatus("error");
    }
  }

  return (
    <section>
      <h2 className="text-sm font-medium mb-4">New category</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="input"
          placeholder="Name (e.g. T-Shirts)"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
          }}
        />
        <input
          className="input"
          placeholder="Slug (e.g. t-shirts)"
          required
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />
        {error && <p className="text-sm text-red-700">{error}</p>}
        {success && <p className="text-sm text-muted">{success}</p>}
        <button className="btn-outline" disabled={status === "loading"}>
          {status === "loading" ? "Creating..." : "Create category"}
        </button>
      </form>
    </section>
  );
}

function ProductForm({
  categories,
  onCreated,
}: {
  categories: Category[];
  onCreated: (p: { id: number; name: string; slug: string; base_price: string; is_active: boolean }) => void;
}) {
  const [categoryId, setCategoryId] = useState("");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!categoryId) {
      setError("Choose a category first");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    setSuccess("");
    try {
      const product = await api.createProduct({
        category_id: Number(categoryId),
        name,
        slug,
        description: description || undefined,
        base_price: basePrice,
      });
      onCreated(product);
      setName("");
      setSlug("");
      setDescription("");
      setBasePrice("");
      setStatus("idle");
      setSuccess("Product created.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create product");
      setStatus("error");
    }
  }

  return (
    <section>
      <h2 className="text-sm font-medium mb-4">New product</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          className="input"
          required
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          className="input"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
          }}
        />
        <input
          className="input"
          placeholder="Slug"
          required
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />
        <textarea
          className="input"
          placeholder="Description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          className="input"
          placeholder="Base price (e.g. 480.00)"
          required
          value={basePrice}
          onChange={(e) => setBasePrice(e.target.value)}
        />
        {error && <p className="text-sm text-red-700">{error}</p>}
        {success && <p className="text-sm text-muted">{success}</p>}
        <button className="btn-outline" disabled={status === "loading"}>
          {status === "loading" ? "Creating..." : "Create product"}
        </button>
      </form>
    </section>
  );
}

function VariantForm({ products }: { products: ProductListItem[] }) {
  const [productId, setProductId] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [imageUrl, setImageUrl] = useState("");
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">("idle");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!productId) {
      setError("Choose a product first");
      setStatus("error");
      return;
    }
    setError("");
    setSuccess("");
    try {
      setStatus("loading");
      await api.createVariant(Number(productId), {
        size,
        color,
        sku,
        price,
        stock_quantity: Number(stock),
        image_url: imageUrl || undefined,
      });
      setSize("");
      setColor("");
      setSku("");
      setPrice("");
      setStock("0");
      setImageUrl("");
      setStatus("done");
      setSuccess("Variant created.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create variant");
      setStatus("error");
    }
  }

  return (
    <section>
      <h2 className="text-sm font-medium mb-4">New variant</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          className="input"
          required
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-3">
          <input
            className="input"
            placeholder="Size (e.g. M)"
            required
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
          <input
            className="input"
            placeholder="Color"
            required
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <input
          className="input"
          placeholder="SKU (unique)"
          required
          value={sku}
          onChange={(e) => setSku(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            className="input"
            placeholder="Price (e.g. 480.00)"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            className="input"
            type="number"
            min={0}
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-muted font-medium uppercase tracking-wider block">Image</span>
          <div className="flex gap-4 items-center">
            {imageUrl ? (
              <div className="relative w-20 h-20 border border-line bg-stone/20 rounded overflow-hidden">
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-white text-[10px] uppercase font-bold transition-opacity"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="w-20 h-20 border border-dashed border-line bg-cream flex items-center justify-center rounded text-xs text-muted font-medium">
                No Image
              </div>
            )}
            <button
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="btn-outline text-xs px-4 py-2 h-auto"
            >
              {imageUrl ? "Change Image" : "Select Image"}
            </button>
          </div>
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        {success && <p className="text-sm text-muted">{success}</p>}
        <button
          className="btn-outline"
          disabled={status === "loading"}
        >
          {status === "loading"
            ? "Creating..."
            : "Create variant"}
        </button>
      </form>

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => setImageUrl(url)}
      />
    </section>
  );
}
