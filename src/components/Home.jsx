import ElegantButton from "./ElegantButton";
import homeImg from "/images/athera.png";

function Home(){
    return(
        <div className="relative h-full w-full">
            <img className=" w-full h-auto" src={homeImg} alt="homeImg" />
            <div className="absolute top-117 right-25 h-30 w-40">
                <p className="text-white font-clash font-thin text-right">
                    <span className="text-gray-500 p-1">VECROS </span>offers Spatial-AI powered drones for Construction, Warehouse, Defense
                        <span className="inline-flex items-center gap-1 group cursor-pointer">
                            <span className="border-b-2 border-transparent group-hover:border-white transition-all duration-300">
                            KNOW MORE
                            </span>
                            <i className="ri-arrow-right-wide-line transform group-hover:translate-x-1 transition-transform duration-300"></i>
                        </span>
                </p>
            </div>
            <div className="absolute text-9xl text-white font-clash font-semibold top-0 left-25 h-50 w-190">
                    <h1>Changing your <span className="text-gray-500">idea</span> of what <span className="text-gray-500">drones</span>
                        <br></br>can do.</h1>
            </div>
            <div  className="absolute top-142 left-168 p-4">
                <ElegantButton label={"Book Free Demo >"} bgcolor={"[#333a3f]"} />
            </div>
        </div>

    )
}
export default Home;