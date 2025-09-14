import React from "react";
import { useSelector } from "react-redux";
import Login from "./login";
import Notifications from "./Notifications";
import ActivityFeed from "./ActivityFeed";
import { logout } from "./redux/userSlice";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addNotification } from "./redux/notificationSlice";
import ".//index.css";

export default function App() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  const [columns, setColumns] = useState({
    todo: { name: "To Do", items: [{ id: "1", content: "Sample Task 1" }] },
    inprogress: { name: "In Progress", items: [] },
    done: { name: "Done", items: [] },
  });

  const onDragEnd = (result) => {
    if (!result.destination) return;
    if (!user || user.role !== "Member") return;

    const { source, destination } = result;
    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];

    const sourceItems = [...sourceCol.items];
    const destItems = [...destCol.items];

    const [moved] = sourceItems.splice(source.index, 1);
    destItems.splice(destination.index, 0, moved);

    setColumns({
      ...columns,
      [source.droppableId]: { ...sourceCol, items: sourceItems },
      [destination.droppableId]: { ...destCol, items: destItems },
    });

    dispatch(addNotification(`${user.username} moved "${moved.content}" to ${destCol.name}`));
  };


  const addTask = () => {
    if (!user || user.role !== "Member") return;
    const taskName = prompt("Enter task name:");
    if (!taskName) return;
    const newTask = { id: Date.now().toString(), content: taskName };
    setColumns({
      ...columns,
      todo: {
        ...columns.todo,
        items: [...columns.todo.items, newTask],
      },
    });
    dispatch(addNotification(`${user.username} added "${taskName}" to To Do`));
  };

  if (!user) return <Login />;

  return (
    
    <div className="dashboard">
       <br></br>
        <br></br>
      <div className="top-bar">
       
        <h2>
          Welcome {user.username} ({user.role})
        </h2>
        <div>
          {user.role === "Member" && <button onClick={addTask}>Add Task</button>}
          <button onClick={() => dispatch(logout())}>Logout</button>
        </div>
      </div>

      <Notifications />

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {Object.entries(columns).map(([colId, col]) => (
            <Droppable droppableId={colId} key={colId}>
              {(provided) => (
                <div
                  className="column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h3>{col.name}</h3>
                  {col.items.map((item, index) => (
                    <Draggable
                      key={item.id}
                      draggableId={item.id}
                      index={index}
                      isDragDisabled={user.role !== "Member"}
                    >
                      {(provided) => (
                        <div
                          className="task"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {item.content}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      <ActivityFeed />
    </div>
  );
}
