import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaRegEdit, FaTrash, FaExternalLinkAlt, FaHandPointRight } from "react-icons/fa";
import Navbar from "../components/Navbar";
import axios from "axios";
import Header from "./Header";

const Card = ({ image, title, subtitle, isSelected, onClick }) => {
  return (
    <div
      className={`border rounded-2xl p-4 shadow-md bg-white relative cursor-pointer ${
        isSelected ? "border-pink-500" : "border-gray-200"
      }`}
      onClick={onClick}
    >
<div className="relative">
  <img src={image} alt={title} className="w-full h-48 object-cover rounded-xl" />
  <div className="absolute top-2 right-2 flex flex-col gap-2">
    <button className="bg-white p-2 rounded-full shadow-md">
      <FaRegEdit className="text-gray-600" />
    </button>
    <button className="bg-white p-2 rounded-full shadow-md">
      <FaTrash className="text-gray-600" />
    </button>
  </div>
</div>

      <div className="mt-3 text-center">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm italic text-gray-600">{subtitle}</p>
      </div>
      <button className="mt-3 w-full flex items-center justify-center bg-green-700 text-white py-2 rounded-xl">
        View <FaExternalLinkAlt className="ml-2" />
      </button>
    </div>
  );
};

const LandingPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchPage, setSearchPage] = useState(0);
  const [plantData, setPlantData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [hasMoreData, setHasMoreData] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchPlantData = async (page, size) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/plants/all`,
        { page, size }
      );
      if (Array.isArray(response.data.content)) {
        setPlantData((prevData) => (page === 0 ? response.data.content : [...prevData, ...response.data.content]));
        setHasMoreData(response.data.content.length > 0);
      } else {
        setPlantData([]);
        setHasMoreData(false);
      }
    } catch (error) {
      console.error("Error fetching plant data", error);
      setHasMoreData(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state?.searchResults) {
      setPlantData(location.state.searchResults);
      setSearchPage(location.state.searchPage || 0);
      setSearchQuery(location.state.searchQuery || "");
      setHasMoreData(location.state.searchResults.length > 0);
    } else {
      setCurrentPage(0);
      fetchPlantData(0, 8);
    }
  }, [location.state]);

  const handleViewMore = () => {
    const nextPage = location.state?.searchResults ? searchPage + 1 : currentPage + 1;
    fetchPlantData(nextPage, 8);
    location.state?.searchResults ? setSearchPage(nextPage) : setCurrentPage(nextPage);
  };

  const handleViewClick = (id) => {
    navigate(`/ProductDetails/${id}`);
  };

  return (
    <div className="flex">
      <div className="flex-1 ml-64 overflow-x-auto px-5 bg-foundationGreen-50">
        <Header />
        <div className="grid grid-cols-3 gap-6 p-6 bg-gray-100 min-h-screen">
          {plantData.map((plant, index) => (
            <Card
              key={plant.id || index}
              image={plant.imageLink || "https://via.placeholder.com/300"}
              title={plant.plantName}
              subtitle={plant.scientificName}
              isSelected={false}
              onClick={() => handleViewClick(plant.id)}
            />
          ))}
        </div>
        <div className="flex justify-center my-5">
          {loading ? (
            <button className="px-6 py-2 bg-gray-400 text-white rounded-lg">Loading...</button>
          ) : (
            <button
              onClick={handleViewMore}
              className={`px-6 py-2 ${hasMoreData ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"} text-white rounded-lg`}
              disabled={!hasMoreData}
            >
              View More
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
