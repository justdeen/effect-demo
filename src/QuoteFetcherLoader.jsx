import {useState, useEffect} from "react"
const RANDOM_QUOTE_URL = "https://inspo-quotes-api.herokuapp.com/quotes/random"

export default function QuoteFetcherLoader() {
    const [quote, setQuote] = useState({ text: "", author: "" })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchAndSetQuote()
        // setIsLoading(false)
    }, []);

    async function fetchAndSetQuote() {
        const response = await fetch(RANDOM_QUOTE_URL)
        const jsonResponse = await response.json();
        const randomQuote = jsonResponse.quote
        setQuote(randomQuote)
        setIsLoading(false)
    }
    return (
        <div>
            {/* <button onClick={fetchAndSetQuote}>Get quote</button> */}
            {isLoading && <p>Loading...</p>}
            <p>title</p>
            <h1>{quote.text}</h1>
            <h3>{quote.author}</h3>
        </div>
    )
}