export default function Banner({ inProgressCount, resolvedCount }) {
    return (
        <div className="flex flex-col sm:flex-row gap-6 md:gap-12 my-10 md:my-14">

            <div className="relative flex-1 bg-gradient-to-r from-blue-500 to-purple-800 py-8 md:py-16 text-white rounded-lg shadow-lg flex flex-col items-center justify-center overflow-hidden">
                <img src="/vector1.png" alt="Left Design" className="absolute left-0 top-0 h-full"/>
                <img src="/vector1.png" alt="Right Design" className="absolute right-0 top-0 h-full rotate-y-180"/>

                <p className="text-2xl font-semibold mb-2 relative z-10">In Progress</p>
                <p className="text-4xl md:text-5xl font-bold relative z-10">{inProgressCount}</p>
            </div>
            <div className="relative flex-1 bg-gradient-to-r from-cyan-600 to-green-800 py-8 md:py-16 text-white rounded-lg shadow-lg flex flex-col items-center justify-center overflow-hidden">
                <img src="/vector1.png" alt="Left Design" className="absolute left-0 top-0 h-full"/>
                <img src="/vector1.png" alt="Right Design" className="absolute right-0 top-0 h-full rotate-y-180"/>

                <p className="text-2xl font-semibold mb-2 relative z-10">Resolved</p>
                <p className="text-4xl md:text-5xl font-bold relative z-10">{resolvedCount}</p>
            </div>

        </div>
    );
}
