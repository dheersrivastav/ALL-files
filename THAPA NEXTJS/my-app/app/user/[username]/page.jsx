const SingleProfile =async(props)=>{
    const user = await props.params
    console.log(user)
    return (
        <div>
            
            <h1>Welcome to profile</h1>
            <p>{user.username}</p> 
        </div>
    )
}
export default SingleProfile