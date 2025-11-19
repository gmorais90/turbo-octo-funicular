
import './App.css'
import {useEffect, useState} from 'react'
import Task from './components/Task'
import AddNewTask from './components/AddNewTask'
import useFetchData from './hooks/useFetchData'

function App() {

  const {getAllTasks} = useFetchData()

  const [data, setData] = useState([])

  useEffect(() => {

    (async () => {
      const tasks = await getAllTasks()
      if (tasks) {
        setData(tasks)
      }
    } 
      
    
    )()

    
  }, [])

  return (
    <>
      <h1>Tasks</h1>
      <table>
        <tbody>
          <tr>
            <td>ID</td>
          <td>Title</td>
          <td>Status</td>
          </tr>
          {data?.map((task) => {
            return <Task key={task.id} data={task} />
          })}
        </tbody>
      </table>
      <br />
      <AddNewTask />
    </>
  )
}

export default App
