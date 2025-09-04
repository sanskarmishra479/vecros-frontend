import AtheraImg from "/images/atheraMid.png";
function MidSection(){
    return(
        <div className="bg-black h-screen w-full p-20" >
            <div className="h-3/5 w-full bg-black flex">
                <div className=" h-full w-2/4 bg-gray-300 ">
                    <img className="mt-4 " src={AtheraImg} alt="" />
                </div>
                <div className="h-fill w-1/4 bg-gray-500 p-3">
                    <h1 className="font-clash text-4xl">
                        <span className="text-white">
                        End-to-End
                        </span>
                        AI-Powered Enterprise Drone Solutions
                    </h1>
                    <p className="mt-2 font-clash ">
                        Hardware, Software and 
                        Services fully supported 
                        by one company - built 
                        exclusively for Enterprises, 
                        Public Safety and Defence
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 group cursor-pointer">
                        <span className="border-b-2 border-transparent group-hover:border-black transition-all duration-300">
                            KNOW MORE
                        </span>
                            <i className="ri-arrow-right-wide-line transform group-hover:translate-x-1 transition-transform duration-300"></i>
                    </span>
                </div>
                <div className="relative h-fill w-1/4 bg-black ">
                        <img src="https://www.vecros.com/static/media/controller2.a008920191c4dbfae900.png" alt="" />
                        <h1 className="absolute top-0 left-0 p-4 text-white font-clash text-3xl mb-3">High Range Controller</h1>
                        <p className="absolute top-20 left-0 p-4 text-white h-20 w-20 font-clash text-[10px]"><span className="text-2xl">20</span>KM Transmission Range</p>
                        <p className="absolute top-20 left-30 p-4 text-white h-20 w-20 font-clash text-[10px]"><span className="text-2xl">2.4</span>Ghz Transmission Frequency</p>
                        <p className="absolute top-20 left-60 p-4 text-white h-20 w-20 font-clash text-[10px]"><span className="text-2xl">1080</span>p 30/60 fps resolution</p>
                </div>

            </div>
            <div className="h-2/5 w-full bg-black flex">
                <div className="h-full w-1/4 bg-black">
                       <img src="https://www.vecros.com/static/media/point-of-interest.a7f199d50280271b2829.png" alt="" />
                </div>
                <div className="h-full w-1/4 bg-gray-500 p-3">
                    <h1 className="font-clash text-4xl text-white mb-2">
                        Point of Interest
                    </h1>
                    <p className="font-clash text-white">
                        Intelligent flight mode that 
                        allows the drone to automatically 
                        circle around a defined subject while 
                        keeping the subject in the center of the frame.</p>
                    <span className="mt-2 inline-flex text-white items-center gap-1 group cursor-pointer">
                        <span className="border-b-2 border-transparent group-hover:border-white transition-all duration-300">
                            EXPLORE
                        </span>
                            <i className="ri-arrow-right-wide-line transform group-hover:translate-x-1 transition-transform duration-300"></i>
                    </span>
                </div>
                <div className="h-full w-1/4 bg-black">
                    <img src="https://www.vecros.com/static/media/obstacle-avoidance.ada345d787f0ec241873.png" alt="map" />
                </div>
                <div className="h-full w-1/4 bg-gray-500 p-3">
                    <h1 className="font-clash text-4xl text-white mb-2">
                            Active Track
                    </h1>
                    <p className="font-clash text-white">
                        Allows your drone to follow a
                        subject, whether it’s 
                        moving or not. The drone 
                        will keep your subject in the 
                        frame as it moves and can even 
                        track it from a distance.
                    </p>

                </div>
            </div>
            
        </div>
    )
}
export default MidSection;