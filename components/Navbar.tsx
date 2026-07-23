"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    console.log(currentUser);
    setUser(currentUser);
  });

  return () => unsubscribe();
}, []);
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-gray-950 border-b border-gray-800 px-8 py-5">

      <Link href="/" className="text-2xl font-bold text-purple-400">
        JaanERead
      </Link>

      <div className="flex gap-6 text-gray-300">
        <Link href="/">Home</Link>
        <Link href="/search">Search</Link>
        <Link href="/explore">Explore</Link>

        {user && (
          <>
            <Link href="/write">Write</Link>
            <Link href="/library">Library</Link>
          </>
        )}

        <Link href="/about">About</Link>
      </div>

      <div className="flex gap-3">

        {!user ? (
          <>
            <Link
              href="/login"
              className="rounded-lg border border-purple-500 px-4 py-2 hover:bg-purple-800"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-lg bg-purple-600 px-4 py-2 hover:bg-purple-700"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/profile"
              className="rounded-lg border border-purple-500 px-4 py-2 hover:bg-purple-800"
            >
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}