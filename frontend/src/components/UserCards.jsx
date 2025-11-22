const UserCards = ({users}) =>{
    return(
        <>
        <section>
        {users.map((user,index) =>(
            <div classname="p-10 bg-amber-600 m-2" key={index}>
                <h5>{users.name}</h5>
                <h5>{users.email}</h5>
                <h5>{users.password}</h5>
            </div>
        ))}
        </section>
        </>
    )
}

export default UserCards;