import { useState } from "react"

export default function Home() {

    interface Album {
        id: number
        name: string
        cover: string
        realease: string
        trackCount: number
    }

    const [data, setData] = useState<Album[]>([])
    const [query, setQuery] = useState('')

    const fetchAPI = async (query: string) => {
        const response = await (await fetch("/api/search", {
            method: 'POST',
            body: query
        })).json()
        setData(response)
    }

  return (
    <>
      <main>
        <div className="container">
            <h1 className="title">Welcome to Side B</h1>
            <div style={{gap: 16, display: "flex", justifyContent: "center"}}>
                <input 
                type="text" value={query} 
                id="search" 
                className="search" 
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Pesquise por um álbum..."/>
                <button onClick={() => fetchAPI(query)} className="submitBtn">Pesquisar</button>
            </div>
            <ul style={{display: "flex", gap: 16}}>
                    {data.map((item) => (
                        <li key={item.id} style={{width: "15%"}}>
                            <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                            <img src={item.cover} alt="Capa do album" width={100} height={100}/>
                            <p style={{color: "darkcyan"}}>{item.name}</p>
                            </div>
                        </li>
                    ))}
                </ul>
        </div>
      </main>
    </>
  )
}
