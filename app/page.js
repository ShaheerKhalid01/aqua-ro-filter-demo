import ProductCard from './components/ProductCard';
import products from './data/products';
import Image from 'next/image';
import Categories from './data/categories';
import Highlights from './components/Highlights';
export default function Home() {
  return (
    <main>
      <Image 
        src="/banner1.jpg" 
        alt="Water filters" 
        width={1000} 
        height={1000} 
        className="w-full h-auto"
        priority
      />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-12">Featured Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {/*<h1 className="text-4xl font-bold text-center mb-12 relative top-10">Our Categories</h1>
        <Categories />*/}
        <h1 className="text-4xl font-bold text-center mb-12 relative top-3">Domestic Water Filter</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div><Image src="/product 3.jpeg" alt="Water filters" width={1000} height={1000} className="w-full h-auto" priority /></div>    
        <h1 className="text-4xl font-bold text-center mb-12 relative top-3">Domestic Water Filter</h1>   
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="flex flex-col md:flex-row gap-8 items-center p-6">
  {/* Left Side - Image */}
  <div className="w-full md:w-1/2">
    <Image 
      src="/product 3.jpeg" 
      alt="About Us" 
      width={600} 
      height={400} 
      className="rounded-lg w-full h-auto"
    />
  </div>
  
  {/* Right Side - About Us */}
  <div className="w-full md:w-1/2">
    <h2 className="text-3xl font-bold mb-4">About Us</h2>
    <p className="text-gray-600 mb-4">
      Aqua R.O Filter is a leading water purification company in Pakistan, offering a wide range of water purification solutions to meet the diverse needs of our customers. Our company is committed to providing high-quality products and services to ensure the safety and health of our customers. We are dedicated to delivering innovative and reliable solutions to help our customers achieve their water purification goals.
    </p>
    <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
      Learn More
    </button>
  </div>
</div>
<div className="flex flex-col md:flex-row-reverse gap-8 items-center p-6 bg-gray-50 rounded-lg my-8">
  {/* Right Side - Image */}
  <div className="w-full md:w-1/2">
    <Image 
      src="/product 2.jpeg" 
      alt="About Us" 
      width={600} 
      height={400} 
      className="rounded-lg w-full h-auto shadow-md"
    />
  </div>
  
  {/* Left Side - About Us */}
  <div className="w-full md:w-1/2">
    <h1 className="text-3xl font-bold mb-4 text-gray-800">High Quality Material</h1>
    <h2 className="text-2xl font-bold mb-4 text-gray-800">Aqua Reverse Osmosis  Water Purifier System</h2>
    <p className="text-gray-600 mb-6 leading-relaxed">
      Aqua R.O Filter is a leading water purification company in Pakistan, offering a wide range of water purification solutions to meet the diverse needs of our customers. Our company is committed to providing high-quality products and services to ensure the safety and health of our customers. We are dedicated to delivering innovative and reliable solutions to help our customers achieve their water purification goals.
    </p>
    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition duration-300">
      Learn More
    </button>
  </div>
</div>
<Highlights />
      </div>
    </main>
  );
}