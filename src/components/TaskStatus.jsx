import { useState } from "react";

export default function TaskStatus({ tasks, onComplete }) {
    const [resolvedTasks, setResolvedTasks] = useState([]);

    const handleComplete = (task) => {
        onComplete(task);
        if (!resolvedTasks.find(t => t.id === task.id)) {
            setResolvedTasks([...resolvedTasks, task]);
        }
    };

    const handleRemove = (id) => {
        setResolvedTasks(resolvedTasks.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-6">
            {/* Task Status */}
            <div>
                <h2 className="text-xl font-bold mb-4">Task Status</h2>
                <div className="bg-white p-4 rounded-md shadow space-y-2">
                    {tasks.length === 0 ? (
                        <p className="text-gray-500">Select a ticket to add to Task Status.</p>
                    ) : (
                        tasks.map((task) => (
                            <div key={task.id} className="bg-green-50 px-4 py-2 rounded-lg shadow-md">
                                <div className="items-center grid text-lg font-semibold gap-2">
                                    <span>{task.title}</span>
                                    <button onClick={() => handleComplete(task)} className="bg-green-500 hover:bg-green-600 text-white px-3 py-0.5 mb-1 text-md rounded" > Complete </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Resolved Status */}
            <div>
                <h2 className="text-xl font-bold mb-4">Resolved Status</h2>
                <div className="bg-white p-4 rounded-md shadow space-y-2">
                    {resolvedTasks.length === 0 ? (
                        <p className="text-gray-500">No resolved tasks yet.</p>
                    ) : (
                        resolvedTasks.map((task) => (
                            <div key={task.id} className="flex justify-between items-center bg-green-50 px-4 py-2 rounded-xl shadow-md" >
                                <div className="grid gap-2">
                                    <span className="text-lg font-semibold">{task.title}</span>
                                    <span className="text-green-600">✅ Completed</span>
                                </div>
                                <button onClick={() => handleRemove(task.id)} className="ml-2 hover:text-red-500 cursor-pointer font-semibold text-gray-400" > remove </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
