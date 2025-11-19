import Status from './Status'


const Task = ({data}) => {

  const updateStatus = (e) => {
    console.log(e.target.value)
  }

  if (!data.id) return

    return <tr>
            <td>{data.id}</td>
            <td className={data.status === 'done' && 'task-done'}>{data.title}</td>
            <td><Status status={data.status} handleChangeStatus={updateStatus} /></td>
          </tr>
}

export default Task