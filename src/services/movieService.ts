import axios from 'axios';
import { type Movie } from '../types/movie';

const BASE_URL = 'https://api.themoviedb.org/3/search/movie';


interface TMDBResponse {
    results: Movie[];
}

async function fetchMovies(query: string): Promise<Movie[]> {
    const token = import.meta.env.VITE_TMDB_TOKEN;

    const config = {
        params: { query, include_adult: 'false', language: 'en-US', page: '1' },
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.get<TMDBResponse>(BASE_URL, config);
        return response.data.results;
    } catch (error) {
        console.error('Помилка під час завантаження фільмів:', error);
        throw error;

    }
};

export default fetchMovies;