import { FaXTwitter, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa6";
export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-full mx-auto px-4 md:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">CS — Ticket System</h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                       Md Samim Khan is simply text of the printing and typesetting industry.Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Company</h2>
                    <ul className="space-y-2 text-gray-500">
                        <li><a href="#" className="hover:text-blue-700">About Us</a></li>
                        <li><a href="#" className="hover:text-blue-700">Our Mission</a></li>
                        <li><a href="#" className="hover:text-blue-700">Contact Sales</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Services</h2>
                    <ul className="space-y-2 text-gray-500">
                        <li><a href="#" className="hover:text-blue-700">Products & Services</a></li>
                        <li><a href="#" className="hover:text-blue-700">Customer Stories</a></li>
                        <li><a href="#" className="hover:text-blue-700">Download Apps</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Information</h2>
                    <ul className="space-y-2 text-gray-500">
                        <li><a href="#" className="hover:text-blue-700">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-blue-700">Terms & Conditions</a></li>
                        <li><a href="#" className="hover:text-blue-700">Join Us</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Social Links</h2>
                    <ul className="space-y-2 text-gray-500">
                        <li className="flex gap-2 items-center"><FaXTwitter className="text-blue-500 hover:rotate-360 duration-300 cursor-pointer" /><a href="#" className="hover:text-blue-700">@CS — Ticket System</a></li>
                        <li className="flex gap-2 items-center"><FaLinkedin className="text-blue-700 hover:rotate-360 duration-300 cursor-pointer" /><a href="#" className="hover:text-blue-700">@CS — Ticket System</a></li>
                        <li className="flex gap-2 items-center"> <FaFacebook className="text-blue-600 hover:rotate-360 duration-300 cursor-pointer" /><a href="#" className="hover:text-blue-700">@CS — Ticket System</a></li>
                        <li className="flex gap-2 items-center"><FaEnvelope className="text-red-600 hover:rotate-360 duration-300 cursor-pointer" /><a href="#" className="hover:text-blue-700">support@cst.com</a></li>
                    </ul>
                </div>
            </div>

            <div className="bg-gray-950 text-center md:py-6 py-4 border-t shadow-xl border-t-gray-500">
                <p className="text-gray-400 text-sm"> © {new Date().getFullYear()} CS — Ticket System. All rights reserved.</p>
            </div>
        </footer>
    );
}
