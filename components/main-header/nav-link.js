"use client"
import Link from "next/link";
import classes from "./nav-link.module.css"
import { usePathname } from "next/navigation";
export default function NavLink({ path, children }) {
    const currPath=usePathname()
  return (
    <Link href={path} className={currPath.startsWith(path) ? `${classes.active} ${classes.link}`: classes.link}>
      {children}
    </Link>
  );
}
