import Link from "next/link"
import { buttonVariants } from "../ui/button"

export function WebNavbar() {
    return (
        <nav className="w-full py-5 flex items-center justify-between">
            <div className="flex items-center gap-8 ">
                <Link href="/" className="text-3xl font-bold">Hi I am Shrinidhi <span className="text-blue-500">I am fan of Rajnikant</span></Link>

                <div className="flex items-center gap-2">
                    <Link className={buttonVariants({
                        variant: "ghost"
                    })} href="/">Home</Link>
                    <Link className={buttonVariants({
                        variant: "ghost"
                    })} href="/blog">Blogs</Link>
                    <Link className={buttonVariants({
                        variant: "ghost"
                    })} href="/create">Create Post</Link>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <Link className={buttonVariants({variant:"link"})} href="/auth/login">Login</Link>
                <Link className={buttonVariants({variant:"link"})} href="/auth/signup">Sign-up</Link>
            </div>

        </nav>

    )
}
