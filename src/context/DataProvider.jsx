import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'

 export const DataContext = createContext()
const BASE_URL =
  "https://task-manager-972e4-default-rtdb.asia-southeast1.firebasedatabase.app";

const DataProvider = ({children}) => {
    const [tasks,setTasks] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState(null)
    const [user,setUser] = useState({})

    const addTask = async(task) =>{
        try {
            const res = await axios.post(`${BASE_URL}/tasks.json`,task)
            let id = res.data.name
            setTasks(prev=>[...prev,{id,...task}])
        } catch (err) {
            console.error("Error adding task:", err);
        }
    }

    const fetchTasks = async() =>{
        setLoading(true)
        try {
            const res = await axios.get(`${BASE_URL}/.json`)
            console.log(res)
            if(res.data.tasks){
                const data = Object.keys(res.data.tasks).map(key=>({id:key,...res.data.tasks[key]}))
                setTasks(data)
            }
            setUser(res.data.userProfile)
        } catch (err) {
            setError(err.message)
            console.error("Error adding task:", err);
        } finally {
            setLoading(false)
        }
    }

    const updateTask = async(id,updatedTask) =>{
        try {
            const res = await axios.put(`${BASE_URL}/tasks/${id}.json`,updatedTask)
            setTasks(prev=>prev.map(task=>task.id==id?{id,...updatedTask}:task))
        } catch (error) {
            console.error("Error adding task:", err);
        }
    }

    const deleteTask = async(id) =>{
        try {
            const res = await axios.delete(`${BASE_URL}/tasks/${id}.json`)
            setTasks(prev=>prev.filter(task=>task.id!==id))
        } catch (err) {
            console.error("Error adding task:", err);
        }
    }

    const updateProfile = async(profile) => {
        try {
            const res = await axios.patch(`${BASE_URL}/userProfile.json`,profile)
            setUser({
                name:profile.name?profile.name:user.name,
                image:profile.image?profile.image:user.image
            })

        } catch (err) {
            console.error("Error adding task:", err);
        }
    }

    useEffect(()=>{
        fetchTasks()
    },[])

  return (
        <DataContext.Provider value={{tasks,loading,error,user,fetchTasks,addTask,deleteTask,updateTask,updateProfile}}>
            {children}
        </DataContext.Provider>
  )
}

export default DataProvider
