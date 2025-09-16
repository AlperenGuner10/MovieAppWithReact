import MyListMovie from "./MyListMovie";

export default function MyMovieList({ selectedmovies, onDeleteFromList }) {
  return selectedmovies.map((selectedMovie) => (
    <MyListMovie
      selectedMovie={selectedMovie}
      key={selectedMovie.id}
      onDeleteFromList={onDeleteFromList}
    />
  ));
}
