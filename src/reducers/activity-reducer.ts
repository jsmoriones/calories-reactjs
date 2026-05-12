import type { Activity } from '../types'

/*
    Primero para crear un reducer en un proyecto de React, hay que tener en cuenta que un reducer se divide en partes, el estado inicial, cuando se define el estado inicial se debe declarar el type osea el tipo de formato de cada clave | las acciones o payloads
*/
export type ActivityActions = 
    {type: 'save-activity', payload: {newActivity: Activity}} |
    {type: 'set-activeId', payload: {id: Activity['id']}} |
    {type: 'delete-activity', payload: {id: Activity['id']}} |
    {type: 'reset-app' }

export type ActivityState = {
    activities: Activity[],
    activeId: Activity['id']
}

const initialActivities = (): Activity[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}

export const initialState : ActivityState = {
    activities: initialActivities(),
    activeId: ''
}

export const activityReducer = (
    state: ActivityState = initialState,
    action: ActivityActions
) => {
    if(action.type === 'save-activity'){
        // Este codigo maneja la logica para actualizar el state
        let updateActivities:Activity[] = []
        if(state.activeId){
            updateActivities = state.activities.map(activity => activity.id === state.activeId ? action.payload.newActivity : activity)
        }else{
            updateActivities = [...state.activities, action.payload.newActivity]
        }


        return {
            ...state,
            activities: updateActivities,
            activeId: ""
        }
    }

    if(action.type === 'set-activeId'){
        return {
            ...state,
            activeId: action.payload.id
        }
    }

    if(action.type === 'delete-activity'){
        return {
            ...state,
            activities: state.activities.filter(activity => activity.id !== action.payload.id)
        }
    }

    if(action.type === 'reset-app'){
        return {
            activities: [],
            activeId: ""
        }
    }

    return state
}