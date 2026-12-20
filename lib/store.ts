import { configureStore } from '@reduxjs/toolkit';
import { emptySplitApi } from './api/emptyApi';


export const makeStore = () => {
    return configureStore({
        reducer: {
            [emptySplitApi.reducerPath] : emptySplitApi.reducer,    
        },
        middleware : (getDefaultMiddleware) => 
            getDefaultMiddleware().concat(emptySplitApi.middleware)
        
    })
}


export type AppStore =  ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']  