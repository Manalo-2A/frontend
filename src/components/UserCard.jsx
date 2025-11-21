
const UserCard = ({ users }) => {
  return (

    <>
        <section classname="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 p-5 bg-slate-200">
            {users.map((user, index) => (
                <div className="p-10 bg-emerald-500 m-2" key={index}>
                    <h5>{user.name}</h5>
                    <h5>{user.email}</h5>
                    <h5>{user.password}</h5>
                </div>
            ))};
        </section>
    </>

    );
}
    

export default UserCard;