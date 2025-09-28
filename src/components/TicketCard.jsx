export default function TicketCard({ ticket, onClick }) {

    return (
        <div className="rounded-lg p-4 bg-white shadow-lg hover:bg-gray-100 cursor-pointer" onClick={onClick} >
            <div className="flex justify-between">
                <h3 className="text-lg font-semibold">{ticket.title}</h3>
                <p className="bg-green-200 rounded-4xl px-2 text-sm font-semibold flex items-center gap-1">
                    <span className="w-3 h-3 bg-green-600 rounded-full"></span> Open </p>
            </div>
            <p className="text-sm text-gray-600 my-3">{ticket.description}</p>
            <div className="flex justify-between items-center mt-2">
                <div className="flex text-sm md:space-x-3 space-x-1.5">
                    <span>#100{ticket.id}</span>
                    <span className={
                        ticket.priority === "High" ? "text-red-500 font-semibold" : ticket.priority === "Medium" ? "text-yellow-300 font-semibold" : "text-green-600 font-semibold"}>
                        Priority: {ticket.priority}
                    </span>
                </div>
                <div className="text-sm flex md:space-x-3 space-x-1.5 text-gray-600">
                    <h2>{ticket.customer}</h2>
                    <p>🗓️{ticket.createdAt}</p>
                </div>
            </div>
        </div>
    );
}
