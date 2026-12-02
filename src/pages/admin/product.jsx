
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { FaPlus, FaSearch, FaBoxOpen } from "react-icons/fa";
import {
    FaRegTrashCan,
    FaPen,
    FaXmark,
    FaTriangleExclamation
} from "react-icons/fa6";
import {
    MdOutlineInventory2,
    MdOutlineAttachMoney,
    MdOutlineErrorOutline
} from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../../components/loader";

export default function AdminProductsPage() {

    const [products, setProducts] = useState([]);
    const [loaded, setLoaded] = useState(false);
    const [search, setSearch] = useState("");

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const backendURL = import.meta.env.VITE_BACKEND_URL;

    // Fetch Products
    async function fetchProducts() {
        try {
            setLoaded(false);
            setErrorMessage("");

            const response = await axios.get(
                `${backendURL}/api/product`
            );

            setProducts(response.data);

        } catch (error) {
            console.log("Product Fetch Error:", error);

            setErrorMessage("Unable to load products. Please try again.");

        } finally {
            setLoaded(true);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    // Search and Filter Products
    const filteredProducts = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return products;

        return products.filter((product) =>
            product.productName?.toLowerCase().includes(keyword) ||
            product.productId?.toLowerCase().includes(keyword)
        );
    }, [products, search]);

    // Dashboard Statistics
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0),
        0
    );

    const lowStockProducts = products.filter(
        (product) => Number(product.stock) > 0 &&
            Number(product.stock) <= 10
    ).length;

    const outOfStockProducts = products.filter(
        (product) => Number(product.stock) <= 0
    ).length;

    // Edit Product
    function editProduct(product) {
        navigate("/admin/editProduct", {
            state: product
        });
    }

    // Delete Product
    async function deleteProduct() {

        if (!selectedProduct) return;

        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login to delete product");
            return;
        }

        try {
            setDeleting(true);
            setDeletingId(selectedProduct.productId);

            await axios.delete(
                `${backendURL}/api/product/${selectedProduct.productId}`,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            setProducts((prev) =>
                prev.filter(
                    (product) =>
                        product.productId !== selectedProduct.productId
                )
            );

            toast.success("Product deleted successfully");

            setSelectedProduct(null);

        } catch (error) {
            console.log("Delete Product Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Error deleting product"
            );

        } finally {
            setDeleting(false);
            setDeletingId(null);
        }
    }

    // Currency Formatter
    function formatPrice(price) {
        return Number(price || 0).toLocaleString("en-LK", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // Stock Status
    function getStockStatus(stock) {
        if (Number(stock) <= 0) {
            return {
                label: "Out of Stock",
                style: "bg-red-500/10 text-red-400 border-red-500/20"
            };
        }

        if (Number(stock) <= 10) {
            return {
                label: "Low Stock",
                style: "bg-orange-500/10 text-orange-400 border-orange-500/20"
            };
        }

        return {
            label: "In Stock",
            style: "bg-green-500/10 text-green-400 border-green-500/20"
        };
    }

    return (
        <div className="w-full min-h-full bg-[#100606]
            text-white rounded-2xl relative p-4 sm:p-6 lg:p-8">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row
                justify-between sm:items-center gap-5 mb-8">

                <div>
                    <p className="text-red-500 text-xs font-bold
                        tracking-[3px] uppercase mb-2">
                        Store Management
                    </p>

                    <h1 className="text-2xl sm:text-3xl font-black">
                        Products Management
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Manage, update and monitor your store products.
                    </p>
                </div>

                <Link
                    to="/admin/addProduct"
                    className="flex items-center justify-center gap-3
                    px-6 py-3 rounded-xl
                    bg-gradient-to-r from-red-800 to-red-600
                    hover:from-red-700 hover:to-red-500
                    text-white text-sm font-bold
                    shadow-[0_0_20px_rgba(220,38,38,0.2)]
                    transition-all duration-300"
                >
                    <FaPlus size={14} />
                    Add New Product
                </Link>

            </div>


            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2
                xl:grid-cols-4 gap-4 mb-8">

                {/* Total Products */}
                <div className="bg-gradient-to-br from-[#291111]
                    to-[#180909] border border-red-900/30
                    rounded-2xl p-5">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-xs font-semibold">
                                Total Products
                            </p>

                            <h2 className="text-3xl font-black mt-3">
                                {totalProducts}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl
                            bg-red-600/15 flex items-center justify-center">
                            <FaBoxOpen className="text-red-500 text-xl" />
                        </div>
                    </div>

                </div>

                {/* Total Stock */}
                <div className="bg-white/[0.03]
                    border border-white/10 rounded-2xl p-5">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-xs font-semibold">
                                Total Stock Units
                            </p>

                            <h2 className="text-3xl font-black mt-3">
                                {totalStock.toLocaleString()}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl
                            bg-blue-500/10 flex items-center justify-center">
                            <MdOutlineInventory2 className="text-blue-400 text-2xl" />
                        </div>
                    </div>

                </div>

                {/* Low Stock */}
                <div className="bg-white/[0.03]
                    border border-white/10 rounded-2xl p-5">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-xs font-semibold">
                                Low Stock Products
                            </p>

                            <h2 className="text-3xl font-black mt-3 text-orange-400">
                                {lowStockProducts}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl
                            bg-orange-500/10 flex items-center justify-center">
                            <FaTriangleExclamation className="text-orange-400 text-xl" />
                        </div>
                    </div>

                </div>

                {/* Out of Stock */}
                <div className="bg-white/[0.03]
                    border border-white/10 rounded-2xl p-5">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-xs font-semibold">
                                Out of Stock
                            </p>

                            <h2 className="text-3xl font-black mt-3 text-red-500">
                                {outOfStockProducts}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl
                            bg-red-500/10 flex items-center justify-center">
                            <MdOutlineErrorOutline className="text-red-500 text-2xl" />
                        </div>
                    </div>

                </div>

            </div>


            {/* Product Management Table */}
            <div className="bg-[#180b0b] border border-red-900/30
                rounded-2xl overflow-hidden">

                {/* Table Header */}
                <div className="p-5 sm:p-6 flex flex-col
                    md:flex-row justify-between md:items-center gap-5">

                    <div>
                        <h2 className="text-lg font-bold">
                            All Products
                        </h2>

                        <p className="text-gray-500 text-xs mt-1">
                            Manage your product inventory
                        </p>
                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-[320px]">

                        <FaSearch className="absolute left-4 top-1/2
                            -translate-y-1/2 text-red-500" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by ID or product name..."
                            className="w-full h-11 pl-11 pr-4
                            bg-black/30 border border-white/10
                            rounded-xl text-white text-sm
                            placeholder:text-gray-600
                            outline-none focus:border-red-600
                            transition-all"
                        />

                    </div>

                </div>

                <div className="border-t border-white/10" />


                {/* Loading */}
                {!loaded ? (

                    <div className="min-h-[300px] flex
                        justify-center items-center">
                        <Loader />
                    </div>

                ) : errorMessage ? (

                    <div className="min-h-[300px] flex flex-col
                        justify-center items-center text-center p-6">

                        <MdOutlineErrorOutline
                            className="text-red-500 text-4xl mb-4"
                        />

                        <p className="text-gray-300 font-semibold">
                            {errorMessage}
                        </p>

                        <button
                            onClick={fetchProducts}
                            className="mt-5 px-5 py-2.5 rounded-xl
                            bg-red-700 hover:bg-red-600
                            text-white text-sm font-bold transition"
                        >
                            Try Again
                        </button>

                    </div>

                ) : filteredProducts.length === 0 ? (

                    /* Empty State */
                    <div className="min-h-[300px] flex flex-col
                        justify-center items-center text-center p-6">

                        <FaBoxOpen className="text-5xl text-gray-700 mb-5" />

                        <h3 className="text-lg font-bold text-white">
                            No Products Found
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            {search
                                ? "Try another product name or ID."
                                : "Start adding products to your store."}
                        </p>

                        {!search && (
                            <Link
                                to="/admin/addProduct"
                                className="mt-5 px-5 py-3 rounded-xl
                                bg-red-700 hover:bg-red-600
                                text-white text-sm font-bold transition"
                            >
                                Add Your First Product
                            </Link>
                        )}

                    </div>

                ) : (

                    <>
                        {/* Desktop Table */}
                        <div className="hidden md:block overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-black/30
                                    text-gray-400 text-xs uppercase
                                    tracking-wider">

                                    <tr>
                                        <th className="px-6 py-5">Product ID</th>
                                        <th className="px-6 py-5">Product Name</th>
                                        <th className="px-6 py-5">Selling Price</th>
                                        <th className="px-6 py-5">Labeled Price</th>
                                        <th className="px-6 py-5">Stock</th>
                                        <th className="px-6 py-5">Status</th>
                                        <th className="px-6 py-5 text-center">Actions</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-white/[0.06]">

                                    {filteredProducts.map((product) => {

                                        const stockStatus = getStockStatus(product.stock);

                                        return (
                                            <tr
                                                key={product.productId}
                                                className="hover:bg-red-950/20 transition-colors"
                                            >

                                                <td className="px-6 py-5">
                                                    <span className="text-red-400
                                                        text-xs font-bold">
                                                        {product.productId}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <p className="text-sm
                                                        text-white font-semibold">
                                                        {product.productName}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="text-white
                                                        text-sm font-semibold">
                                                        LKR {formatPrice(product.price)}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="text-gray-400 text-sm">
                                                        LKR {formatPrice(product.labeledPrice)}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="text-gray-300 text-sm font-bold">
                                                        {product.stock}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className={`px-3 py-1.5 rounded-full
                                                        border text-[10px] font-bold
                                                        ${stockStatus.style}`}>
                                                        {stockStatus.label}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex justify-center items-center gap-2">

                                                        <button
                                                            onClick={() => editProduct(product)}
                                                            title="Edit Product"
                                                            className="w-9 h-9 rounded-lg
                                                            flex items-center justify-center
                                                            bg-orange-500/10 border border-orange-500/20
                                                            text-orange-400 hover:bg-orange-500
                                                            hover:text-white transition"
                                                        >
                                                            <FaPen size={13} />
                                                        </button>

                                                        <button
                                                            onClick={() => setSelectedProduct(product)}
                                                            title="Delete Product"
                                                            disabled={deletingId === product.productId}
                                                            className="w-9 h-9 rounded-lg
                                                            flex items-center justify-center
                                                            bg-red-500/10 border border-red-500/20
                                                            text-red-400 hover:bg-red-600
                                                            hover:text-white transition"
                                                        >
                                                            <FaRegTrashCan size={14} />
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        );
                                    })}

                                </tbody>

                            </table>

                        </div>


                        {/* Mobile Product Cards */}
                        <div className="md:hidden p-4 space-y-4">

                            {filteredProducts.map((product) => {

                                const stockStatus = getStockStatus(product.stock);

                                return (
                                    <div
                                        key={product.productId}
                                        className="p-4 rounded-xl
                                        bg-black/20 border border-white/10"
                                    >

                                        <div className="flex justify-between gap-3">

                                            <div className="min-w-0">
                                                <p className="text-red-400
                                                    text-[10px] font-bold mb-1">
                                                    {product.productId}
                                                </p>

                                                <h3 className="text-white
                                                    font-bold text-sm break-words">
                                                    {product.productName}
                                                </h3>
                                            </div>

                                            <span className={`h-fit shrink-0 px-2 py-1
                                                rounded-full border text-[9px] font-bold
                                                ${stockStatus.style}`}>
                                                {stockStatus.label}
                                            </span>

                                        </div>

                                        <div className="grid grid-cols-2 gap-3 mt-5">

                                            <div>
                                                <p className="text-gray-500 text-xs">
                                                    Selling Price
                                                </p>
                                                <p className="text-red-400
                                                    text-sm font-bold mt-1">
                                                    LKR {formatPrice(product.price)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-gray-500 text-xs">
                                                    Labeled Price
                                                </p>
                                                <p className="text-white
                                                    text-sm font-semibold mt-1">
                                                    LKR {formatPrice(product.labeledPrice)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-gray-500 text-xs">
                                                    Available Stock
                                                </p>
                                                <p className="text-white
                                                    text-sm font-bold mt-1">
                                                    {product.stock} Units
                                                </p>
                                            </div>

                                        </div>

                                        <div className="flex gap-3 mt-5 pt-4
                                            border-t border-white/10">

                                            <button
                                                onClick={() => editProduct(product)}
                                                className="flex-1 py-2.5 rounded-lg
                                                bg-orange-500/10 border border-orange-500/20
                                                text-orange-400 text-xs font-bold
                                                flex items-center justify-center gap-2
                                                hover:bg-orange-500 hover:text-white transition"
                                            >
                                                <FaPen />
                                                Edit Product
                                            </button>

                                            <button
                                                onClick={() => setSelectedProduct(product)}
                                                className="flex-1 py-2.5 rounded-lg
                                                bg-red-500/10 border border-red-500/20
                                                text-red-400 text-xs font-bold
                                                flex items-center justify-center gap-2
                                                hover:bg-red-600 hover:text-white transition"
                                            >
                                                <FaRegTrashCan />
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    </>
                )}

                {/* Table Footer */}
                {loaded && !errorMessage && filteredProducts.length > 0 && (
                    <div className="px-5 py-4 border-t border-white/10
                        flex justify-between items-center">

                        <p className="text-gray-500 text-xs">
                            Showing {filteredProducts.length} of {totalProducts} products
                        </p>

                        <span className="text-red-400 text-xs font-semibold">
                            B.STORE ADMIN
                        </span>

                    </div>
                )}

            </div>


            {/* Delete Confirmation Modal */}
            {selectedProduct && (

                <div
                    className="fixed inset-0 z-[200]
                    bg-black/80 backdrop-blur-sm
                    flex items-center justify-center p-4"
                    onClick={() => !deleting && setSelectedProduct(null)}
                >

                    <div
                        className="w-full max-w-md p-6 sm:p-8
                        bg-gradient-to-br from-[#251010]
                        to-[#100606] border border-red-900/40
                        rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.15)]"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="flex justify-between items-center mb-6">

                            <div className="w-14 h-14 rounded-2xl
                                bg-red-500/10 border border-red-500/20
                                flex items-center justify-center">
                                <FaTriangleExclamation
                                    className="text-red-500 text-2xl"
                                />
                            </div>

                            <button
                                onClick={() => setSelectedProduct(null)}
                                disabled={deleting}
                                className="text-gray-500 hover:text-white transition"
                            >
                                <FaXmark size={22} />
                            </button>

                        </div>

                        <h2 className="text-xl font-black text-white">
                            Delete Product?
                        </h2>

                        <p className="text-gray-400 text-sm
                            leading-6 mt-3">
                            Are you sure you want to delete
                            <span className="text-red-400 font-bold">
                                {" "}{selectedProduct.productName}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="flex gap-3 mt-8">

                            <button
                                onClick={() => setSelectedProduct(null)}
                                disabled={deleting}
                                className="flex-1 py-3 rounded-xl
                                bg-white/5 border border-white/10
                                text-gray-300 hover:bg-white/10
                                text-sm font-bold transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={deleteProduct}
                                disabled={deleting}
                                className="flex-1 py-3 rounded-xl
                                bg-red-700 hover:bg-red-600
                                text-white text-sm font-bold
                                transition disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Delete Product"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}
