import { useParams } from 'react-router-dom'

function DetailPagina() {
    const { id } = useParams()

    return (
        <section>
            <h1>{id}</h1>
        </section>
    )
}

export default DetailPagina