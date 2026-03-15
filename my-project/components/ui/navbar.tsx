import { Button } from "./button"

function Navbar(){
    return(
        <div className="sticky border-b  px-4 py-2 top-0 z-50 w-full">
            <nav className="flex items-center justify-between gap-4">
{/*reddit*/}
<div className="flex items-center gap-2">
<h1 className="text-2xl">reddit</h1>
</div>

{/*search bar*/}
<div className="flex flex-1 max-w-2xl">
    <div className=" relative w-full">
       <input type="text" placeholder="Seacrh for ..."
       className="text-center border border-orange-500 w-full rounded-2xl"/>
    </div>
</div>
{/*buttons*/}
<div className="flex items-center gap-2">
    <Button variant="ghost">GetApp</Button>
    <Button className="rounded-full bg-orange-500">Login</Button>
</div>
            </nav>
        </div>
    )
}
export default Navbar