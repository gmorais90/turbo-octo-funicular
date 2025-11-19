const Status = ({status = 'pending', handleChangeStatus}) => {
    return <select defaultValue={status} onChange={handleChangeStatus}>
        <option value="pending">Pending</option>
        <option value="done">Done</option>
    </select>
}

export default Status