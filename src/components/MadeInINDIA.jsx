function MadeInINDIA(){
    return(
        <div className="relative h-screen w-full flex items-center justify-center bg-black">
            <img
                className=" pl-140 max-h-full w-auto"
                src="https://www.vecros.com/static/media/indianFlag.aefdcb6f98a75fb2486a.png"
                alt="Indian Flag"
            />
            <div className="font-clash text-white  absolute">
                <div>
                    <h1 className="text-4xl text-white">Fully Compliant. Fully Assured Manufactured in <span className="text-amber-700">INDIA</span></h1>
                    <p className="ml-45">Designed, Supported and Manufactured in India, DGCA Compliant</p>
                </div>
            </div>
        </div>


    )
}
export default MadeInINDIA;