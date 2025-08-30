import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "./Header"; 

const ProductDetails = () => {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [firstImage, setFirstImage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlantDetails = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/plants/${id}`
        );
        const plantData = response.data;
        console.log(plantData);
        setPlant(plantData);
        setFirstImage(plantData.imageLink);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching plant details:", error);
        setLoading(false);
      }
    };

    fetchPlantDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex">
    <div className="flex-1 ml-64 overflow-x-auto px-5 bg-foundationGreen-50">
    <Header /> 
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Image Section */}
          <img
            src="/mnt/data/image.png" // Updated with uploaded image
            alt="Neem Tree"
            className="w-full h-64 object-cover rounded-lg"
          />

          {/* Overview Section */}
          <div>
            <h2 className="text-2xl font-bold text-green-700">Neem Tree</h2>
            <p className="text-gray-600 italic">Azadirachta Indica</p>
            <p className="mt-2 text-sm text-gray-700">
              The Neem tree is known for its medicinal properties and air-purifying
              qualities. It thrives in tropical climates with minimal water
              requirements.
            </p>
            <div className="mt-4 space-y-2">
              <p><strong>Scientific Name:</strong> Azadirachta Indica</p>
              <p><strong>Origin:</strong> India</p>
              <p><strong>Type:</strong> Tree</p>
              <p><strong>Best Land Suitable Condition:</strong> Well-Drained Soil</p>
              <p><strong>Life Span:</strong> 200+ Years</p>
              <p><strong>Present Height:</strong> 1.5m Meters</p>
              <p><strong>Light Requirement:</strong> Full Sun</p>
              <p><strong>Soil Mix:</strong> Sandy</p>
              <p><strong>Water Requirement:</strong> Low</p>
              <p><strong>Plants Geo Conditions:</strong> Tropical</p>
              <p><strong>Plant Weather Conditions:</strong> Hot And Dry</p>
              <p><strong>Water Absorption Rate:</strong> Slow</p>
              <p><strong>Plants Quantity:</strong> 50</p>
              <p><strong>Bag Size:</strong> Medium</p>
              <p><strong>Transpiration Rate:</strong> Low</p>
              <p><strong>Drought Tolerance:</strong> Yes</p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-6">
          <h3 className="text-xl font-bold text-green-700">Features</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Flowers: Yes</li>
            <li>Fruits: Yes</li>
            <li>Fruit Color: Green</li>
            <li>Flower Color: White</li>
            <li>Leaf Type: Compound</li>
            <li>Leaf Size: Small</li>
            <li>Leaf Color: Dark Green</li>
            <li>Drought Tolerance: Yes</li>
            <li>Height: 5m - 25m</li>
          </ul>
        </div>

        {/* QR Code Section (Replace with actual QR code image) */}
        <div className="mt-6 text-center">
          <img src="/mnt/data/image.png" alt="QR Code" className="w-32 mx-auto" />
        </div>

        {/* References Section */}
        <div className="mt-6">
          <h3 className="text-xl font-bold text-green-700">References</h3>
          <img
            src="/mnt/data/image.png" // Updated with uploaded reference image
            alt="Reference"
            className="w-full h-48 object-cover rounded-lg mt-2"
          />
        </div>
      </div>
    </div>
    </div>
    </div>
    // </div>

  
  );
};

export default ProductDetails;
