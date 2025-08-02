import Image from "next/image";
import mealIcon from "@/assets/icons/meal.png";
import communityIcon from "@/assets/icons/community.png";
import eventsIcon from "@/assets/icons/events.png";
import classes from "./page.module.css";
export default function Community() {
  return (
  <>
    <header className={classes.header}>
    <h1>One shared Passion : <span className={classes.highlight}>Food</span></h1>
    <p>Join our community and share your favourite recipe</p>
    </header>
    <main className={classes.main}>
        <h2>Community Perks</h2>
        <ul className={classes.perks}>
            <li>
                <Image src={mealIcon} alt="A delicious meal"></Image>
                <p>Share and discover recipes</p>
                
            </li>
            <li>
                <Image src={communityIcon} alt="a croud of people cooking"></Image>
                <p>Find new Friend & like minded people</p>
            </li>
            <li>
                <Image src={eventsIcon} alt="a croud of people at a cooking event"></Image>
                <p>Participate in exclusive events</p>
            </li>
        </ul>
    </main>
  </>)
}
