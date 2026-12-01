function NieuwePostpagina() {
    return (
        <section>
            <h1>Nieuwe post</h1>
            <form>
                <label htmlFor="title">Titel</label>
                <input id="title" name="title" type="text" />

                <label htmlFor="content">Inhoud</label>
                <textarea id="content" name="content" rows="6" />

                <button type="submit">Post aanmaken</button>
            </form>
        </section>
    )
}

export default NieuwePostpagina