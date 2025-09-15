export default function Restcard({ element }) {
  const info = element?.info;
  const imageId = info?.cloudinaryImageId;
  const name = info?.name;
  const rating = info?.avgRatingString;
  const time = info?.sla?.slaString; // delivery time
  const cuisines = info?.cuisines?.join(", ");
  const locality = info?.locality;
  const offer = info?.aggregatedDiscountInfoV3?.header; // discount header

  if (!imageId) return null;

  return (
    <div className="inline-block bg-white rounded-xl w-64 flex-shrink-0 cursor-pointer">
      {/* Image Container */}
      <div className="relative">
        <img
          className="w-full h-40 object-cover rounded-xl"
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${imageId}`}
          alt={name}
        />
        {/* Offer Banner */}
        {offer && (
          <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 text-sm rounded">
            {offer}
          </div>
        )}
      </div>


      {/* Text Content */}
      <div className="p-2">
        <h2 className="text-lg font-semibold truncate">{name}</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-700">
          <span className="text-green-600">⭐ {rating}</span>
          
          <span>• {time}</span>
        </div>
        <p className="text-sm text-gray-500 truncate">{cuisines}</p>
        <p className="text-sm text-gray-400">{locality}</p>
      </div>
      <div><h1>this is the best restaurant in this area</h1></div>
    </div>
  );
}

