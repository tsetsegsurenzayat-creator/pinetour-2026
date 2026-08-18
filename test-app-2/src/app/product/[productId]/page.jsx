"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Heart as HeartIcon, Truck as TruckIcon, ShieldCheck as ShieldIcon } from "lucide-react"
import{use, useState, useEffect} from "react"
// import { Card, CardDescription, CardTitle, CardCategory } from "@/components/ui/card";
// import { Badge } from "lucide-react";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { Star, Heart, Truck, ShieldCheck } from "lucide-[#18181b]" // эсвэл lucide-react-оос оруулна
// import { Heart as HeartIcon, Truck as TruckIcon, ShieldCheck as ShieldIcon } from "lucide-react"

export default function Home({params}) {
    const unwrappedParams= use(params);
    const [product, setProduct] = useState(null);
    const productId = unwrappedParams.productId;
    const [relatedProduct, setRelatedProduct] = useState([])

    useEffect(() => {
        const fetchSingleProduct = async() => {
          const response= await fetch (`https://dummyjson.com/products/${productId}`)
          const data= await response.json();
          setProduct(data)
        }
        fetchSingleProduct()
    }, [])

    useEffect(() => {
         if(product === null) return;

         const fetchRelatedProducts= async() => {
          const response = await fetch(`https://dummyjson.com/products/category/${product?.category}`)
          const data= await response.json()
          setRelatedProduct(
            data.products.filter((product) => 
              Number(product.id) !== Number(productId)).slice(0, 5)
          ) 
         }
         fetchRelatedProducts()
    }, [product])
return (
    <div className="max-w-7xl mx-auto px-6 py-8 text-slate-900 font-sans">
      
      {/* 1. Breadcrumb (shadcn/ui) */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-semibold text-slate-900">
              {product?.title || "Red Lipstick"}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* 2. Main Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-start">
        
        {/* Left Image Container */}
        <div className="bg-[#f4f4f5] rounded-3xl p-8 flex items-center justify-center min-h-420px">
          <img
            src={product?.thumbnail}
            alt={product?.title || "Product Image"}
            className="w-full max-h-380px object-contain"
          />
        </div>

        {/* Right Details */}
        <div className="flex flex-col gap-5">
          {/* Title */}
          <h1 className="text-4xl font-bold tracking-tight">{product?.title}</h1>

          {/* Rating & Brand */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex text-black">
              {"★".repeat(Math.floor(product?.rating || 4))}
              {"☆".repeat(5 - Math.floor(product?.rating || 4))}
            </div>
            <span className="font-bold">{product?.rating || "4.4"}</span>
            <span className="text-muted-foreground">
              Brand: <strong className="text-slate-800 font-semibold">{product?.brand || "Chic Cosmetics"}</strong>
            </span>
          </div>

          {/* Price & Discount Badge (shadcn/ui) */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold">${product?.price}</span>
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none font-semibold px-2.5 py-0.5 rounded-full">
              {product?.discountPercentage ? `${Math.round(product.discountPercentage)}% OFF` : "12% OFF"}
            </Badge>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed">
            {product?.description}
          </p>

          {/* Stock Info */}
          <div className="text-sm">
            <span className="font-semibold">Availability: </span>
            <span className="text-emerald-600 font-semibold">
              In Stock ({product?.stock || 91} available)
            </span>
          </div>

          {/* Quantity Selector (shadcn/ui Select) */}
          <div className="flex flex-col gap-1.5 w-24">
            <label className="text-xs font-semibold text-slate-700">Quantity</label>
            <Select defaultValue="1">
              <SelectTrigger className="w-full rounded-lg border-slate-300">
                <SelectValue placeholder="1" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons (shadcn/ui Button) */}
          <div className="flex gap-4 pt-2">
            <Button className="flex-1 bg-[#18181b] hover:bg-black text-white h-12 rounded-xl text-sm font-medium">
              Add to Cart
            </Button>
            <Button variant="outline" className="flex-1 h-12 rounded-xl text-sm font-medium border-slate-200">
              <HeartIcon className="w-4 h-4 mr-2" /> Add to Wishlist
            </Button>
          </div>

          {/* Delivery & Return Info */}
          <div className="border-t border-slate-100 pt-5 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <TruckIcon className="w-5 h-5 text-slate-700 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900">Free Shipping</p>
                <p className="text-xs text-muted-foreground">Free standard shipping on orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldIcon className="w-5 h-5 text-slate-700 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">Shop with confidence with our 30-day return policy</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Related Products Section */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProduct?.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-3xl p-6 flex items-center justify-center bg-white aspect-square hover:shadow-md transition-shadow cursor-pointer"
            >
              <img
                src={item.thumbnail || item.images?.[0]}
                alt={item.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  )

    // return (
    //    <div>
    //       <div className="flex p-20">   
    //          <div>
    //            <img  className="w-150 p-10 border-2 rounded-4xl " src={product?.thumbnail} />
    //          </div>
    //          <div>
    //             <CardTitle className="font-semibold text-3xl  pl-20">{product?.title}</CardTitle>
    //             <div>
    //                <div className="font-bold text-5xl pl-20 pt-20">${product?.price}</div>   
    //             </div>
    //             <CardDescription className="pt-20 pl-20">{product?.description}</CardDescription>
    //           </div>
    //       </div>
    //       <div>
    //         {relatedProduct.map((product) => {
    //           return (
    //             <div key={product.id}>
    //              {product.title}
    //             </div>
    //           )
    //           })
    //         }
    //        </div>
    //     </div>
    //   )
}

