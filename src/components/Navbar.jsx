
const Navbar = () => {
  const setpage = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior : "smooth",
      block : "start"
    })
  }
  return (
    <>
    <div className="flex justify-between items-center bg-green-400 text-white p-4">
        <div className="text-2xl">
            Logo
        </div>

        <div className="flex gap-10 text-2xl">
            <button onClick={()=> setpage("home")}>Home</button>
            <button onClick={()=> setpage("about")}>About</button>
            <button onClick={()=> setpage("login")}>Login</button>
        </div>
    </div>
    </>
  )
}

export default Navbar
