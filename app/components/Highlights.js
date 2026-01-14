// app/components/Highlights.js
import { FaTruck, FaShieldAlt, FaHeadset, FaTrophy } from 'react-icons/fa';

const Highlights = () => {
  const features = [
    {
      icon: <FaTruck className="text-4xl text-blue-600" />,
      title: "Free Shipping",
      description: "Free shipping on all orders over $99"
    },
    {
      icon: <FaShieldAlt className="text-4xl text-blue-600" />,
      title: "2 Years Warranty",
      description: "Every product comes with 2 years warranty"
    },
    {
      icon: <FaHeadset className="text-4xl text-blue-600" />,
      title: "24/7 Support",
      description: "Our support team is always here to help you"
    },
    {
      icon: <FaTrophy className="text-4xl text-blue-600" />,
      title: "Premium Quality",
      description: "We provide only the best quality products"
    }
  ];

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 hover:bg-gray-50 rounded-lg transition-all duration-300">
              <div className="mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Highlights;