import { Dispatch, useState, useEffect } from "react"
import { v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import type {Activity} from "../types"
import { ActivityActions, ActivityState } from "../reducers/activity-reducer"

type FormProps = {
    dispatch: Dispatch<ActivityActions>,
    state: ActivityState
}

const initialState: Activity = {
    id: uuidv4(),
    category: 1,
    name: "",
    calories: 0
}

export default function Form({dispatch, state} : FormProps) {

    const [activity, setActivity] = useState<Activity>(initialState)

    useEffect(() => {
        if(state.activeId){
            const selectedItem = state.activities.filter((stateActivity) => stateActivity.id === state.activeId)[0]

            setActivity(selectedItem)
        }
    }, [state.activeId])

    //let textoSubmit = useMemo(() => activity.category === 1 ?"Guardar Comida":"Guardar Ejercicio", [activity.category])

    const handleActivity = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {

        const isNumberField = ["category", "calories"].includes(e.target.id)
        
        setActivity({...activity, [e.target.id]: isNumberField ? +e.target.value : e.target.value})
    }

    const validate = () => {
        const {name, calories} = activity

        return name.trim() !== "" && calories > 0
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        dispatch({type: "save-activity", payload: {newActivity: activity}})

        setActivity({
            ...initialState,
            id: uuidv4()
        })
    }

    return (
        <form
            className="space-y-5 bg-white shadow p-10 rounded-lg"
            onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="category" className="font-bold">Categoría:</label>
            <select
                id="category"
                className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                value={activity.category}
                onChange={ (e) => handleActivity(e) }>
                {
                    categories.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))
                }
            </select>
        </div>
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="name" className="font-bold">Actividad:</label>
            <input
                id="name"
                type="text"
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
                value={activity.name}
                onChange={ (e) => handleActivity(e) }
            />
        </div>
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="calories" className="font-bold">Calorías:</label>
            <input
                id="calories"
                type="number"
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Calorías ej. 300 o 50"
                value={activity.calories}
                onChange={ (e) => handleActivity(e) }
            />
        </div>

        <input
            type="submit"
            className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:bg-gray-400 disabled:cursor-auto"
            value={activity.category === 1 ?"Guardar Comida":"Guardar Ejercicio"}//"Guardar Comida o Guardar Ejercicio"
            disabled={!validate()}
        />
        </form>
    )
}
