function Detail(){
    return(
        <div className=" font-clash flex h-120px w-full p-20">
            <div className="h-full w-2/5 pr-10">
                <h1 className="font-semibold text-4xl mb-2">Human like Flight Inspired by Nature</h1>
                <p>Powered by JetPix Autonomy Engine</p>
                <p>JETPIX™ is state of the art Operating System developed by experts at VECROS</p>
                <p>JETPIX™ is equipped with vision aided navigation technology that enables a fail safe path planning and gives you confidence to fly in any environment.</p>
                <span className="inline-flex items-center gap-1 group cursor-pointer">
                            <span className="border-b-2 border-transparent group-hover:border-black transition-all duration-300">
                                EXPLORE JETPIX
                            </span>
                            <i className="ri-arrow-right-wide-line transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </span>
            </div>
            <div className="font-bold text-8xl relative border-l-[1px] h-full w-3/5 pl-10">
                 <h1 className="mb-10">INCREDIBLE</h1>
                 <h1 className="mt-15 ml-90">ATHERA</h1>
                 <img className="absolute -top-28 h-110 w-auto ml-6" src="https://www.vecros.com/static/media/athera_tilted_card_img.eaa2c54f76cfed53384f.png" alt="drone" />
            </div>

        </div>
    )
}
export default Detail;