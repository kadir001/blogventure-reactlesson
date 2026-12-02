import { Link } from 'react-router-dom'
import posts from '../../constants/data.json'

function PostPagina() {
    return (
        <section>
            <h1>Alle posts</h1>
            <p>Aantal posts: {posts.length}</p>

            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link to={`/posts/${post.id}`}>
                            {post.title} ({post.author})
                        </Link>
                        <p>
                            {post.comments} reacties - {post.shares} keer gedeeld
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default PostPagina