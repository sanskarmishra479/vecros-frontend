import ProductCard from "./ProductCard";

function ProductSection(){
    return(
        <div className="h-110vh w-full bg-black">
            <div className="flex items-center justify-center">
                <h1 className="font-clash font-semibold text-4xl text-white">Our Product</h1>
            </div>
            <div className=" flex items-center justify-between p-20 gap-4 ">
            <ProductCard 
                label={"Enterprise"}
                imgLink={"https://www.vecros.com/static/media/AtheraRevampedImage.d8d1d55b6ce261b80777.png"}
                ProductName={"ATHERA"}
                ProductDetial={"India's 1st Spatial AI Drone"}
            
            />
                        <ProductCard 
                label={"Coming Soon"}
                labelColor={"red-600"}
                imgLink={"https://www.vecros.com/static/media/jasper_card_img.31117df275a26e14f83f.png"}
                ProductName={"JASPER"}
                ProductDetial={"Tactical and Confined space agnostic"}
            
            />
                        <ProductCard 
                label={"R&D"}
                imgLink={"https://www.vecros.com/static/media/jetcore.47aa90b7bbffbd4ca377.png"}
                ProductName={"JETCORE"}
                ProductDetial={"Designed for Spatial AI"}
            
            />
            </div>
        </div>
    )
}
export default ProductSection;