import { Suspense, useState } from "react";
import "./App.css";
import AiCard from "./Components/AiCard";
import Banner from "./Components/Banner";
import Footer from "./Components/Footer";
import NavBar from "./Components/Navbar";
import Cart from "./Components/Cart";
import { ToastContainer } from "react-toastify";

const getModels = async () => {
  const res = await fetch("/models.json");
  return res.json();
};

function App() {
  const [activeTab, setActiveTab] = useState("model");
  const modelPromise = getModels();

  const [carts, setCarts] = useState([]);
  console.log(setCarts);
  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>

      <div className="tabs tabs-box justify-center bg-transparent">
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full w-40 bg-linear-gradient(to right, red, orange, yellow)"
          aria-label="Models"
          onClick={() => setActiveTab("model")}
          defaultChecked
        />
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full w-40 bg-"
          aria-label="Cart"
          aria-label={`Cart (${carts.length})`}
          onClick={() => setActiveTab("cart")}
        />
      </div>

      <Suspense fallback="loading models...">
        {activeTab === "model" && <AiCard modelPromise={modelPromise} carts={carts} setCarts={setCarts}></AiCard>}
        {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}
      </Suspense>

      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
