import React from 'react';

const TaskStatus = ({ inProgressTasks, onTaskResolve }) => {
  return (
    <div className="flex-1 w-full lg:w-1/2">
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="font-bold text-lg mb-2">Task Status</h3>
        <p>Select a ticket to add to Task Status</p>
        <h4 className="font-semibold mt-4">In-Progress Tasks</h4>
        {inProgressTasks.length > 0 ? (
          <div className="space-y-4">
            {inProgressTasks.map(task => (
              <div
                key={task.id}
                className="p-3 border rounded-md cursor-pointer"
                onClick={() => onTaskResolve(task)}
              >
                <h5 className="font-medium">{task.title}</h5>
                <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                  In-Progress
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No in-progress tasks yet.</p>
        )}
      </div>
    </div>
  );
};

export default TaskStatus;