import Footer from "./components/Footer";
import Header from "./components/Header";
import PropertyList from "./components/property/PropertyList";
import Title from "./components/Title";
import properties from "./data/properties";

function App() {
  return (
    <>
      <div>
        <Header />
        <main className="pb-24">
          <Title />
          <PropertyList properties={properties}/>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
