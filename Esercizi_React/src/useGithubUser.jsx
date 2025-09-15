import useSWR from "swr";

// fetcher di default
const fetcher = (url) => fetch(url).then((res) => res.json());

export default function useGithubUser(username) {
  // se username è null, non fare richiesta
  const { data, error, mutate } = useSWR(
    username ? `https://api.github.com/users/${username}` : null,
    fetcher
  );

  // funzione per fare refetch manuale
  const refetch = () => mutate();

  return {
    data,
    isLoading: !error && !data,
    isError: error,
    refetch,
  };
}
