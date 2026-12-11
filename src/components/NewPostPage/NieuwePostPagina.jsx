import {useState} from "react";
import { useNavigate } from "react-router-dom";
import calculateReadTime from "../../helpers/berekenLeestijd.js";
import FormInput from "../../components/FormInput/FormInput.jsx";
import FormTextarea from "../../components/FormTextArea/FormTextarea.jsx";

function NieuwePostpagina() {
    const navigate = useNavigate();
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
        navigate('/posts');
    }


    return (
        <section>
            <h1>Nieuwe post</h1>
                <form onSubmit={handleSubmit}>

                    <FormInput
                        label="Titel"
                        id="title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                    <br />
                     <FormInput
                        label="subtitle"
                        id="subtitle"
                        value={subtitle}
                        onChange={(event) => setSubtitle(event.target.value)}
                    />
                    <br />
                    <FormInput
                        label="author"
                        id="author"
                        value={author}
                        onChange={(event) => setAuthor(event.target.value)}
                    />
                    <br />
                    <FormTextarea
                        label="Inhoud"
                        id="content"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                    />
                    <br />
                    <button type="submit">Post aanmaken</button>
                </form>
        </section>
    )
}

export default NieuwePostpagina
