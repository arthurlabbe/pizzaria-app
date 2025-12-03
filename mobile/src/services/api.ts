import axios from "axios";

const api = axios.create({
  baseURL: "https://pizzaria-api-eight.vercel.app",
  withCredentials: false
});

export { api };
//http://localhost:3333
//https://pizzaria-api-eight.vercel.app
//http://192.168.3.12:3333
