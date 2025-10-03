import "./App.css";
import FirstAlert from "./components/Alert";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import MyNav from "./components/MyNav";
import fantasy from "./data/fantasy.json";

function App() {
  return (
    <>
      <MyNav home="Home" about="About" browse="Browse" />
      <FirstAlert />
      <BookList books={fantasy} />
      <Footer />
    </>
  );
}

export default App;
