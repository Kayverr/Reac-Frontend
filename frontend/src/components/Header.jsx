const Header = ({name, course}) =>{
    return(
        <>
        <section className="bg-[#180121] m-10 p-10 gap-3">
            <h1 className="text-3xl text-purple-600">How do you heal a broken <p className="text-red-700">heart?</p> </h1>

            <h2 className="text-2xl text-white text-justify mt-5 hover:text-green-600">
                How do you heal a broken heart
                That feels like it will never beat this much again Oh no 
                <a href="..." className="no-underline hover:underline hover:text-amber-600">I just can't let go</a> How do you heal a broken heart
                That feels like it will never love this much again
            </h2>
            <h2 className="text-right text-blue-800 ">Kylieee {name}</h2>
            <h2 className="text-right text-red-800">from {course}</h2>
        </section>
        </>
    )
}

export default Header;