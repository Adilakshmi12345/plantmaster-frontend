import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "./Header";

const PlantDetailsScanner = () => {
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
    <div className="flex flex-col md:flex-row">
      <div className="flex-1 ml-0 md:ml-64 overflow-x-auto px-4 md:px-5 bg-foundationGreen-50">
        <Header />
        <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
          <div className="max-w-7xl mt-10 mx-auto rounded-lg p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
              <div>
                <img
                  src={firstImage || '/default-image.jpg'}
                  alt="Plant Image"
                  className="w-full h-48 md:h-80 object-cover rounded-lg"
                  loading="lazy"
                />
                <div className="text-2xl font-bold my-3">
                  <p className="text-base sm:text-lg text-xl">
                    {plant?.plantName}
                  </p>
                  <p className="text-gray-600 italic text-base sm:text-lg text-xl">
                    {plant?.scientificName}
                  </p>
                  {/* <p className="mt-3 text-base">
                    The Neem tree is known for its medicinal properties and air-purifying
                    qualities. It thrives in tropical climates with minimal water
                    requirements.
                  </p> */}
                  <p className="text-base sm:text-lg text-xl mt-3">
              {plant?.plantDescription || "No description available"}
            </p>
                  <h3 className="text-3xl text-4xl font-bold text-[#06402B] pt-5">Features</h3>
                  <ul className="list-disc list-inside mb-3 flex flex-col gap-y-1.5">
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Flowers:</strong>
                      <span className="text-[#696969] ml-2">{plant?.givesFlowers ? "Yes" : "No"}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Fruits:</strong> <span className="text-[#696969] ml-2">{plant?.givesFruits ? "Yes" : "No"}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Fruit Color:</strong> <span className="text-[#696969] ml-2">{plant?.fruitColor || "N/A"}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Flower Color:</strong> <span className="text-[#696969] ml-2"> {plant?.flowerColor || "N/A"}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Leaf Type:</strong> <span className="text-[#696969] ml-2">{plant?.leafType}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Leaf Size:</strong> <span className="text-[#696969] ml-2"> {plant?.leafSize}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Leaf Color:</strong> <span className="text-[#696969] ml-2">{plant?.leafColor}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Drought Tolerance:</strong>{" "}
                      <span className="text-[#696969] ml-2">  {plant?.droughtTolerance ? "Yes" : "No"}</span>
                    </li>
                    <li className="text-base sm:text-lg text-xl">
                      <strong>Height:</strong> <span className="text-[#696969] ml-2">{plant?.minHeight} -{" "}
                      {plant?.maxHeight} meters</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h2 className="text-3xl text-4xl font-bold text-[#06402B]">Overview</h2>
                <div className="mt-4 space-y-2 ">
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Plant Name:</strong> <span className="text-[#696969] ml-2">{plant?.plantName}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Scientific Name:</strong> <span className="text-[#696969] ml-2">{plant?.scientificName}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Origin:</strong> <span className="text-[#696969] ml-2">{plant?.plantOrigin}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Type:</strong> <span className="text-[#696969] ml-2">{plant?.plantType}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Best Land Suitable Condition:</strong>{" "}
                    <span className="text-[#696969] ml-2">{plant?.bestLandSuitableCondition}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Life Span:</strong> <span className="text-[#696969] ml-2"> {plant?.plantLifeSpan}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Present Height:</strong> <span className="text-[#696969] ml-2"> {plant?.plantsPresentHeight}{" "}
                    meters</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Light Requirement:</strong> <span className="text-[#696969] ml-2">{plant?.lightRequirement}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Soil Mix:</strong> <span className="text-[#696969] ml-2"> {plant?.soilMix}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Water Requirement:</strong> <span className="text-[#696969] ml-2"> {plant?.waterRequirement}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Plants Geo Conditions:</strong>{" "}
                    <span className="text-[#696969] ml-2">{plant?.plantsGeoConditions}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Plant Weather Conditions:</strong>{" "}
                    <span className="text-[#696969] ml-2">{plant?.plantWeatherConditions}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Water Absorption Rate:</strong>{" "}
                    <span className="text-[#696969] ml-2">  {plant?.waterAbsorptionRate}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Plants Quantity:</strong> <span className="text-[#696969] ml-2">{plant?.plantsQty}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Bag Size:</strong> <span className="text-[#696969] ml-2">{plant?.bagSize}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Transpiration Rate:</strong> <span className="text-[#696969] ml-2">{plant?.transpirationRate}</span>
                  </p>
                  <p className="text-base sm:text-lg text-xl">
                    <strong>Drought Tolerance:</strong>{" "}
                    <span className="text-[#696969] ml-2"> {plant?.droughtTolerance ? "Yes" : "No"}</span>
                  </p>
                  {/* QR Code */}
                  {plant.qrCode && (
                    <img
                      src={`data:image/png;base64,${plant.qrCode}`}
                      alt="QR Code"
                      className="qr-code"
                    />
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-green-700">References</h3>
                {/* Audio */}
                {plant.audioUrl && (
                  <audio controls>
                    <source src={plant.audioUrl} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                )}

                {plant.videoUrl && (
                  <div className="video-container my-4">
                    <iframe
                      width="100%"
                      height="315"
                      src={plant.videoUrl.replace("watch?v=", "embed/")}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title="Plant Video"
                    ></iframe>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetailsScanner;
// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { FaSearch, FaSlidersH, FaBell } from "react-icons/fa";
// import Header from "./Header"; 

// const PlantDetailsScanner = () => {
//   const { id } = useParams();
//   const [plant, setPlant] = useState(null);
//   const [firstImage, setFirstImage] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPlantDetails = async () => {
//       try {
//         const response = await axios.get(
//           `${process.env.REACT_APP_API_URL}/api/plants/${id}`
//         );
//         const plantData = response.data;
//         console.log(plantData);
//         setPlant(plantData);
//         setFirstImage(plantData.imageLink);

//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching plant details:", error);
//         setLoading(false);
//       }
//     };

//     fetchPlantDetails();
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="loader">Loading...</div>
//       </div>
//     );
//   }

//   return (
//   <>
//     {/* <Header />  */}

//     {/* <h1>HIII</h1> */}
//   </>
//   );
// };

// export default PlantDetailsScanner;
