import axios from 'axios';

export default async function movieDBApi( url: string, query: string = '' ) {
    try {
        const response = await axios.get(`https://api.themoviedb.org/3${url}?api_key=${process.env.REACT_APP_TMDB_API_KEY}&language=es-MX&query=${query}`);

        return response;
    } catch (error) {
        Promise.reject(error);
    }
}