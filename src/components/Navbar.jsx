export default function Navbar() {
    return (
        <nav class="bg-gray-100 shadow-lg py-4 px-4 md:px-10 flex justify-between items-center relative">
            <h1 class="text-2xl font-bold text-indigo-600 flex gap-1">CS — Ticket <span className="hidden md:block">Samim</span>
            </h1>
            <input type="checkbox" id="menu-toggle" class="hidden peer" />
            <label for="menu-toggle" class="md:hidden cursor-pointer text-2xl font-bold"> ☰ </label>

            <div class="hidden peer-checked:flex flex-col md:flex md:flex-row space-y-2 md:space-y-0 md:space-x-6 items-center mt-4 md:mt-0 absolute md:static top-full left-0 w-full md:w-auto bg-gray-50 md:bg-transparent shadow-md md:shadow-none p-4 md:p-0 z-50">
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">Home</a>
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">FAQ</a>
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">Changelog</a>
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">Blog</a>
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">Download</a>
                <a href="#" class="font-semibold hover:font-bold hover:text-indigo-600">Contact</a>
                <button class="font-bold text-white px-4 cursor-pointer py-2 rounded bg-linear-to-r from-cyan-500 to-blue-600">
                    + New Ticket
                </button>
            </div>
        </nav>
    );
}
