"use client"
import { useRouter } from "next/navigation"

 export default function LogoutButton() {
    async function handleLogout() {
        
        //fetch
        try{
            const response = await fetch("/api/auth/logout", {
                method:"POST",
               
            })

        }
        //router.push...
    }catch{
//error msg
    }
    const router =useRouter();
    return (
        <button className="text-gray-500 hover:text-gray-900">Log out</button>
    )
    
    
}