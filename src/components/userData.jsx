import { useState } from "react";

export default function UserData() {
    const [user, setUser] = useState(null);

    return(
        <>
        {user == null ? (
            <div className="grid grid-cols-2 gap-3">

                <Link
                    to="/login"
                    onClick={closeMenu}
                    className="py-3 text-center rounded-xl
                    border border-red-800/40 text-white
                    hover:bg-red-950/50 transition text-sm font-semibold cursor-pointer"
                >
                    Login
                </Link>
                <Link
                    to="/register"
                    onClick={closeMenu}
                    className="py-3 text-center rounded-xl
                    bg-red-700 hover:bg-red-600
                    text-white transition text-sm font-bold cursor-pointer"
                >
                    Register
                </Link>
            </div>
        ):(
            <button
                onClick={Logout}
                className="w-full flex items-center justify-center gap-2
                py-3 rounded-xl bg-red-900/30
                border border-red-800/40 text-red-400
                hover:bg-red-700 hover:text-white transition
                text-sm font-semibold cursor-pointer"
            >
                <MdOutlineLogin size={21} />
                Logout
            </button>
        )}
        </>
    )
}