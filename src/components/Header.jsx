const Header =({name,course}) => {
    return(
        <>
            <header>
                <article className="bg-emerald-500 rounded-lg m-5 p-5">
                    <h1 className="m-10 text-5xl">{name}</h1>
                    <p className="m-10 text-2xl">{course}</p>
                </article>
            </header>
        </>


    )
}

export default Header;