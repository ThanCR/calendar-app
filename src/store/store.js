import { configureStore } from "@reduxjs/toolkit";
import { calendarSlice} from './calendar/calendarSlice'
import { uiSlice } from './ui/uiSlice'
import { authSlice } from '../auth/index'


export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        calendar: calendarSlice.reducer,
        ui: uiSlice.reducer
    },
    middleware: (getDefaultMiddlewarte) => getDefaultMiddlewarte({
        serializableCheck: false
    })
})
