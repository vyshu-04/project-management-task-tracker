import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todo: [
    { id: "task-1", content: "Design database schema" },
    { id: "task-2", content: "Setup React project" },
  ],
  inprogress: [
    { id: "task-3", content: "Implement login system" },
  ],
  done: [
    { id: "task-4", content: "Write project proposal" },
  ],
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    moveTask: (state, action) => {
      const { source, destination } = action.payload;
      const sourceCol = state[source.column];
      const destCol = state[destination.column];

      const [movedTask] = sourceCol.splice(source.index, 1);
      destCol.splice(destination.index, 0, movedTask);
    },
    addTask: (state, action) => {
      const { column, task } = action.payload;
      state[column].unshift(task); 
    },
  },
});

export const { moveTask, addTask } = taskSlice.actions;
export default taskSlice.reducer;
