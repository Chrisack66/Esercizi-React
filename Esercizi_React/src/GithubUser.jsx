import useGithubUser from "./useGithubUser";

function GithubUser({ username }) {
  const { data, isLoading, isError, refetch } = useGithubUser(username);

  if (!username) return <p>No username provided</p>;
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching user data</p>;

  return (
    <div>
      <h2>GitHub User: {data.login}</h2>
      <img src={data.avatar_url} alt={data.login} width={100} />
      <p>Followers: {data.followers}</p>
      <p>Following: {data.following}</p>
      <button onClick={refetch}>Refetch</button>
    </div>
  );
}

export default GithubUser;
