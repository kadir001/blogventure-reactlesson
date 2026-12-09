import {useState} from "react";
import calculateReadTime from "../../helpers/berekenLeestijd.js";

function NieuwePostpagina() {
    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");


    function handleSubmit(event) {
        event.preventDefault();

        const newPost = {
            title: title,
            subtitle: subtitle,
            content: content,
            author: author,
            created: new Date().toISOString(),
            readTime: calculateReadTime(content),
            comments: 0,
            shares: 0
        };

        console.log(newPost);
    }


    return (
        <section>
            <h1>Nieuwe post</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Titel</label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />

                    <label htmlFor="subtitle">Subtitel</label>
                    <input
                        id="subtitle"
                        name="subtitle"
                        type="text"
                        value={subtitle}
                        onChange={(event) => setSubtitle(event.target.value)}
                        required
                    />

                    <label htmlFor="author">Auteur</label>
                    <input
                        id="author"
                        name="author"
                        type="text"
                        value={author}
                        onChange={(event) => setAuthor(event.target.value)}
                        required
                    />

                    <label htmlFor="content">Inhoud</label>
                    <textarea
                        id="content"
                        name="content"
                        rows="6"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        minLength={300}
                        maxLength={2000}
                        required
                    />

                    <button type="submit">Post aanmaken</button>
                </form>
        </section>
    )
}

export default NieuwePostpagina