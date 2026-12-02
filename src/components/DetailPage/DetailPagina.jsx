import { Link, useParams } from 'react-router-dom'
import posts from '../../constants/data.json'

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('nl-NL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    })
}

function DetailPagina() {
    const { id } = useParams()
    const post = posts.find((post) => post.id === Number(id))

    if (!post) {
        return (
            <section>
                <h1>Post niet gevonden</h1>
                <Link to="/posts">Terug naar de overzichtspagina</Link>
            </section>
        )
    }

    return (
        <article>
            <h1>
                {post.title} ({post.readTime} minuten)
            </h1>

            <h2>{post.subtitle}</h2>

            <p>
                Geschreven door {post.author} op {formatDate(post.created)}
            </p>

            <p>{post.content}</p>

            <p>
                {post.comments} reacties - {post.shares} keer gedeeld
            </p>

            <Link to="/posts">Terug naar de overzichtspagina</Link>
        </article>
    )
}

export default DetailPagina