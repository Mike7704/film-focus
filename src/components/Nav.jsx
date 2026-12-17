import { UserButton } from "@clerk/nextjs";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import headerStyle from "@/styles/header.module.css";

export default async function Nav() {
  const { userId } = await auth();
  return (
    <nav className={headerStyle.nav_container}>
      <Link aria-label="Home" className={headerStyle.nav_button} href={"/"}>
        Home
      </Link>
      <Link aria-label="movie-catalogue" className={headerStyle.nav_button} href={"/movie-catalogue"}>
        Movie Catalogue
      </Link>
      <Link aria-label="movie-picker" className={headerStyle.nav_button} href={"/movie-picker"}>
        Movie Picker
      </Link>
      {userId ? (
        <UserButton />
      ) : (
        <SignInButton>
          <button className={headerStyle.nav_button}>Sign In</button>
        </SignInButton>
      )}
    </nav>
  );
}
