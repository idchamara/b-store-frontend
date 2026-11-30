
import { useEffect, useState } from "react";
import axios from "axios";

import NavBar from "../../components/navBar";
import Loader from "../../components/loader";
import ProductCard from "../../components/productCard";

import {
    FaSearch,
    FaShoppingBag,
    FaArrowRight
} from "react-icons/fa";

import {
    MdOutlineInventory2,
    MdOutlineErrorOutline
} from "react-icons/md";

import { CiEraser } from "react-icons/ci";

import { Link } from "react-router-dom";

export default function ProductsPage() {

    const [productList, setProductList] = useState([]);
    const [productLoaded, setProductLoaded] = useState(false);

    const [search, setSearch] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const backendURL = import.meta.env.VITE_BACKEND_URL;

    // Fetch All Products
    useEffect(() => {

        async function fetchProducts() {
            try {
                setProductLoaded(false);
                setErrorMessage("");

                const res = await axios.get(
                    `${backendURL}/api/product`
                );

                setProductList(res.data);
            } catch (error) {
                console.log("Product Fetch Error:", error);

                setErrorMessage(
                    "Unable to load products. Please try again."
                );
            } finally {
                setProductLoaded(true);
            }
        }

        fetchProducts();

    }, [backendURL]);


    // Search Products
    async function searchProduct(e) {

        if (e) e.preventDefault();

        if (!search.trim()) {
            resetSearch();
            return;
        }

        try {
            setIsSearching(true);
            setErrorMessage("");

            const res = await axios.get(
                `${backendURL}/api/product/search/${encodeURIComponent(search.trim())}`
            );

            setProductList(res.data.products || []);

        } catch (error) {
            console.log(
                "Search Error:",
                error.response?.data || error
            );

            setProductList([]);

            setErrorMessage(
                "Something went wrong while searching. Please try again."
            );

        } finally {
            setIsSearching(false);
        }
    }


    // Reset Search
    async function resetSearch() {

        setSearch("");
        setErrorMessage("");

        try {
            setIsSearching(true);

            const res = await axios.get(
                `${backendURL}/api/product`
            );

            setProductList(res.data);

        } catch (error) {
            console.log("Reset Error:", error);

            setErrorMessage(
                "Unable to reload products. Please try again."
            );

        } finally {
            setIsSearching(false);
        }
    }


    return (
        <div className="min-h-screen bg-[#100606] text-white">

            <NavBar />

            {/* Hero Section */}
            <section className="relative overflow-hidden
                border-b border-red-900/20">

                {/* Background Effects */}
                <div className="absolute w-[400px] h-[400px]
                    bg-red-700/10 blur-[130px] rounded-full
                    -top-40 -left-20 pointer-events-none" />

                <div className="absolute w-[350px] h-[350px]
                    bg-red-900/10 blur-[120px] rounded-full
                    top-10 right-0 pointer-events-none" />

                <div className="relative max-w-[1400px] mx-auto
                    px-5 sm:px-8 lg:px-12 py-14 sm:py-20">

                    <div className="max-w-3xl">

                        {/* Label */}
                        <div className="inline-flex items-center gap-2
                            px-4 py-2 rounded-full
                            bg-red-600/10 border border-red-600/20
                            text-red-400 text-xs font-bold
                            tracking-[2px] mb-6">

                            <FaShoppingBag size={13} />
                            B.STORE COLLECTION
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl
                            lg:text-6xl font-black tracking-tight
                            leading-tight">

                            Discover Your
                            <span className="block text-transparent
                                bg-clip-text bg-gradient-to-r
                                from-red-500 via-red-400 to-red-700">
                                Favourite Products.
                            </span>

                        </h1>

                        <p className="text-gray-400 text-sm
                            sm:text-base leading-7 mt-5 max-w-xl">
                            Explore our exclusive collection and
                            discover products that match your style.
                            Find what you love at B.STORE.
                        </p>

                        {/* Decorative Bottom */}
                        <div className="flex items-center gap-3 mt-8">
                            <div className="w-12 h-[3px] bg-red-600 rounded-full" />
                            <div className="w-3 h-[3px] bg-red-900 rounded-full" />
                            <div className="w-2 h-[3px] bg-red-950 rounded-full" />
                        </div>

                    </div>

                </div>
            </section>


            {/* Products Section */}
            <section className="max-w-[1500px] mx-auto
                px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

                {/* Section Header */}
                <div className="flex flex-col lg:flex-row
                    justify-between lg:items-end gap-6 mb-8">

                    <div>
                        <p className="text-red-500 text-xs
                            font-bold tracking-[3px] uppercase mb-3">
                            Explore Collection
                        </p>

                        <h2 className="text-2xl sm:text-3xl
                            font-bold text-white">
                            Our Products
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Find your next favourite item.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <form
                        onSubmit={searchProduct}
                        className="w-full lg:w-auto flex flex-col
                        sm:flex-row gap-3"
                    >

                        <div className="relative w-full sm:w-[350px]
                            lg:w-[380px]">

                            <FaSearch
                                className="absolute left-4 top-1/2
                                -translate-y-1/2 text-red-500"
                                size={16}
                            />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                type="text"
                                placeholder="Search products..."
                                className="w-full h-12 pl-11 pr-4
                                bg-[#1a0c0c] border border-red-900/40
                                rounded-xl text-white text-sm
                                placeholder:text-gray-600
                                outline-none
                                focus:border-red-600
                                focus:ring-2 focus:ring-red-600/10
                                transition-all duration-300"
                            />

                        </div>

                        {/* Search Button */}
                        <button
                            type="submit"
                            disabled={isSearching}
                            className="h-12 px-6 rounded-xl
                            bg-gradient-to-r from-red-800 to-red-600
                            hover:from-red-700 hover:to-red-500
                            text-white text-sm font-bold
                            flex items-center justify-center gap-2
                            shadow-[0_0_15px_rgba(220,38,38,0.15)]
                            transition-all duration-300
                            disabled:opacity-50
                            cursor-pointer"
                        >
                            <FaSearch size={13} />
                            Search
                        </button>

                        {/* Clear Button */}
                        <button
                            type="button"
                            onClick={resetSearch}
                            disabled={isSearching}
                            title="Clear search"
                            className="h-12 px-5 rounded-xl
                            bg-white/[0.04] border border-white/10
                            text-gray-400 hover:text-white
                            hover:bg-red-900/40 hover:border-red-700
                            flex items-center justify-center gap-2
                            transition-all duration-300
                            disabled:opacity-50
                            cursor-pointer"
                        >
                            <CiEraser size={22} />
                            <span className="text-sm">Clear</span>
                        </button>

                    </form>

                </div>


                {/* Product Count */}
                <div className="flex justify-between items-center
                    border-b border-white/10 pb-4 mb-7">

                    <div className="flex items-center gap-2">
                        <MdOutlineInventory2
                            className="text-red-500"
                            size={20}
                        />

                        <p className="text-sm text-gray-400">
                            Showing
                            <span className="text-white font-bold mx-1">
                                {productList.length}
                            </span>
                            products
                        </p>
                    </div>

                    {search.trim() && (
                        <p className="text-xs text-gray-500">
                            Search: <span className="text-red-400">
                                {search}
                            </span>
                        </p>
                    )}

                </div>


                {/* Product Content */}
                {!productLoaded ? (

                    <div className="min-h-[350px] flex
                        justify-center items-center">
                        <Loader />
                    </div>

                ) : errorMessage ? (

                    /* Error State */
                    <div className="min-h-[350px] flex flex-col
                        justify-center items-center text-center">

                        <div className="w-16 h-16 rounded-2xl
                            bg-red-600/10 border border-red-600/20
                            flex items-center justify-center mb-5">

                            <MdOutlineErrorOutline
                                size={35}
                                className="text-red-500"
                            />

                        </div>

                        <h3 className="text-xl font-bold text-white">
                            Something went wrong
                        </h3>

                        <p className="text-gray-500 text-sm mt-3">
                            {errorMessage}
                        </p>

                        <button
                            onClick={resetSearch}
                            className="mt-6 px-6 py-3 rounded-xl
                            bg-red-700 hover:bg-red-600
                            text-white text-sm font-bold transition"
                        >
                            Try Again
                        </button>

                    </div>

                ) : isSearching ? (

                    <div className="min-h-[300px] flex
                        justify-center items-center">
                        <Loader />
                    </div>

                ) : productList.length > 0 ? (

                    /* Product Grid */
                    <div className="grid grid-cols-1
                        sm:grid-cols-2 lg:grid-cols-3
                        xl:grid-cols-4 gap-5 sm:gap-7
                        justify-items-center">

                        {productList.map((product) => (
                            <ProductCard
                                key={product.productId}
                                product={product}
                            />
                        ))}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="min-h-[350px] flex
                        flex-col justify-center items-center
                        text-center py-10">

                        <div className="w-20 h-20 rounded-3xl
                            bg-red-600/10 border border-red-600/20
                            flex items-center justify-center mb-6">

                            <FaShoppingBag
                                size={32}
                                className="text-red-500"
                            />

                        </div>

                        <h3 className="text-xl sm:text-2xl
                            font-bold text-white">
                            No Products Found
                        </h3>

                        <p className="text-gray-500 text-sm
                            mt-3 max-w-sm leading-6">
                            We couldn't find any products matching
                            your search. Try another keyword.
                        </p>

                        <button
                            onClick={resetSearch}
                            className="mt-7 px-6 py-3 rounded-xl
                            bg-gradient-to-r from-red-800 to-red-600
                            hover:from-red-700 hover:to-red-500
                            text-white text-sm font-bold
                            flex items-center gap-2 transition"
                        >
                            View All Products
                            <FaArrowRight size={13} />
                        </button>

                    </div>

                )}

            </section>

        </div>
    );
}
