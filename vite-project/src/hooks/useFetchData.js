

const useFetchData = () => {

  const getAllTasks = async () => {
    try {
      const response = await fetch('http://localhost:3000/tasks')
      console.log(response)
      return response
    } catch (e) {
      console.error(e)
    }
  }

  return {
      getAllTasks
  }
}

export default useFetchData