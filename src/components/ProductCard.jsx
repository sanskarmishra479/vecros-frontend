import ElegantButton from "./ElegantButton";

function ProductCard({
    label,
    imgLink,
    ProductName,
    ProductDetial,
}) {
    return (
        <div className="relative h-100 w-120 border-[1px] border-gray-700 rounded-2xl overflow-hidden shadow-md">
            <div className="absolute top-2 left-2 bg-gray-800 px-3 py-1 rounded-md shadow-sm">
                <h1 className="text-sm font-semibold text-white">{label}</h1>
            </div>

            <img src={imgLink} alt="productImg" className="h-auto w-full object-cover" />

            <div className="absolute bottom-4 left-4 right-4">
                <div className="mb-3">
                    <h1 className="text-lg font-bold text-white">{ProductName}</h1>
                    <p className="text-sm text-gray-300">{ProductDetial}</p>
                </div>

                <span className="inline-flex bg-gray-500 rounded-md p-2 text-white items-center gap-1 group cursor-pointer">
                    <span className="border-b-2 border-transparent group-hover:border-white transition-all duration-300">
                        EXPLORE
                    </span>
                    <i className="ri-arrow-right-wide-line transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </span>
            </div>
        </div>
    );
}

export default ProductCard;
