import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        timer: 2
    },
    reducers: {
        addTimer: (state) => {
            state.timer += 1
        }
    }
})

export const {addTimer} = counterSlice.actions;
export default counterSlice.reducer;