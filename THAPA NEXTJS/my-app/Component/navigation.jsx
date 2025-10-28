import Link from "next/link"


const Navigation=()=>{
    return(
        <div className="text-5xl bg-amber-200" >
            <ul>
                <li>
                    <Link href="/">Home</Link>
                </li>

                <li>
                    <Link href="/users/about">About</Link>
                </li>

                <li>
                    <Link href="/users/contact">Contact</Link>
                </li>

                <li>
                    <Link href="/users/service">Service</Link>
                </li>
            </ul>
        </div>
    )
}

export default Navigation


// not using group slug