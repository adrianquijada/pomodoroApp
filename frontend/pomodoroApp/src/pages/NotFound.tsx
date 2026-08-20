import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <section>
            <div>Hey! Your're not supposed to be here!</div>
            <Link to ="/" className = "cursor-pointer bg-amber-400">Home</Link>
        </section>
    );
}