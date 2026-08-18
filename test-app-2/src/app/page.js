"use client";

import { useState, useEffect } from "react";
import { Card, CardDescription, CardTitle, CardCategory } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { ShoppingBag } from "lucide-react"

export default function ProductList() {
  const [products, setProducts] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      let response;

      if (searchValue === "") {
        response = await fetch("https://dummyjson.com/products");
      } else {
        response = await fetch(
          `https://dummyjson.com/products/search?q=${searchValue}`,
        );
      }

      const data = await response.json();
      setProducts(data.products);
      setIsLoading(false);
    };
    fetchProducts();
  }, [searchValue]);

  const handleSearchInput = (event) => {
    setSearchValue(event.target.value);
  };

  if (isLoading) return "loading...";

  const handleRedirect = (productId) => {
    router.push(`/product/${productId}`);
  };
return (
    <div className="min-h-screen bg-white text-gray-900 font-sans pb-16">
      
      {/* 1. Header Section */}
      <header className="border-b border-gray-100 py-4 mb-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="border-2 border-black p-1 rounded-md">
              <ShoppingBag className="w-5 h-5 text-black" />
            </div>
            <span>E-Commerce</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 space-y-6">
        {/* 2. Search Bar */}
        <div className="max-w-md">
          <Input
            placeholder="Search products..."
            value={searchValue}
            onChange={handleSearchInput}
            className="w-full rounded-xl border-gray-200 bg-white py-2.5 px-4 text-sm shadow-none focus-visible:ring-1 focus-visible:ring-black"
          />
        </div>

        {/* 3. Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="border border-gray-200 rounded-2xl p-5 bg-white flex flex-col justify-between shadow-none hover:shadow-md transition-shadow duration-200"
              >
                <div>
                  {/* Product Image */}
                  <div className="w-full aspect-square flex items-center justify-center p-4 mb-4">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Title & Category */}
                  <div className="space-y-1 mb-6">
                    <h3 className="font-bold text-base text-gray-900 leading-snug line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      {product.category || "Beauty"}
                    </p>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-base font-extrabold text-gray-900">
                    ${product.price}
                  </span>
                  <Button
                    onClick={() => handleRedirect(product.id)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold text-xs rounded-xl h-9 px-4 shadow-none transition"
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 text-gray-500">
            No products found.
          </div>
        )}
      </main>

    </div>
  )
}
  // return (
  //   <div className="p-10">
  //     <h1 className="text-3xl font-semibold ">Products</h1>
  //     <div className="w-full flex flex-wrap max-w-1xl gap-8 ">
  //       <Input value={searchValue} onChange={handleSearchInput} />
  //       {products?.map((product) => {
  //         return (
  //           <Card key={product.id} className="w-70" flex>
  //             <img src={product.thumbnail} />
  //             <CardTitle className="font-semibold">{product.title}</CardTitle>
  //             <CardDescription>{product.description}</CardDescription>
  //             <Button
  //               onClick={() => handleRedirect(product.id)}
  //             >
  //               View product
  //             </Button>
  //           </Card>
  //         );
  //       })}
  //     </div>
  //   </div>
  // );

