import ElegantButton from "./ElegantButton";

function Navbar() {
    return (
        <div className="h-16 w-full flex items-center justify-evenly bg-black text-white font-clash font-thin text-[15px]">
            <img className="h-10 w-auto mt-3" src="https://www.vecros.com/static/media/logo.ffda51cadb3fb4901613.png" alt="logo" />
            
           <div className="relative group">
                <h1 className="cursor-pointer">Products</h1>
                <div className="absolute top-6 left-0 hidden group-hover:flex flex-col bg-white text-black p-2 rounded shadow-lg min-w-[120px]">
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Hardware</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Software</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Services</a>
                </div>
            </div>

            <div className="relative group">
                <h1 className="cursor-pointer">Solutions</h1>
                <div className="absolute top-6 left-0 hidden group-hover:flex flex-col bg-white text-black p-2 rounded shadow-lg min-w-[120px]">
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Mapping</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Oil & Gas</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Constrution</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Agriculture</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Public safety</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Transportation</a>
                </div>
            </div>

            <div className="relative group">
                <h1 className="cursor-pointer">Resources</h1>
                <div className="absolute top-6 left-0 hidden group-hover:flex flex-col bg-white text-black p-2 rounded shadow-lg min-w-[120px]">
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 1</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 2</a>
                </div>
            </div>

            <div className="relative group">
                <h1 className="cursor-pointer">Support</h1>
                <div className="absolute top-6 left-0 hidden group-hover:flex flex-col bg-white text-black p-2 rounded shadow-lg min-w-[120px]">
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 1</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 2</a>
                </div>
            </div>
            <div className="relative group">
                <h1 className="cursor-pointer">About</h1>
                <div className="absolute top-6 left-0 hidden group-hover:flex flex-col bg-white text-black p-2 rounded shadow-lg min-w-[120px]">
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 1</a>
                    <a href="#" className="hover:bg-gray-100 p-1 rounded">Solution 2</a>
                </div>
            </div>

            <ElegantButton label={"Book Free Demo"} bgcolor={"black"} />
        </div>
    );
}

export default Navbar;
