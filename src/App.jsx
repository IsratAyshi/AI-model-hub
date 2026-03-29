
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Navbar from './Components/Navbar/Navbar'
import Cart from './Components/Cart/Cart'

const getModels = async () => {
  const res = await fetch('/models.json')
  const data = await res.json()
  return data;
}

// const modelsPromise = getModels(); // bahire likhle suspense na dileo kaj kore, karon eta ekbar call hobe, ar jekono jaygay use kora jabe

function App() {

  const modelsPromise = getModels(); // eta function er bhetor use korle suspense use kortei hobe, naile error dibe

  const [activeTab, setActiveTab] = useState('models');

  const [cart, setCart] = useState([]);

  return (
    <>

      <Navbar></Navbar>
      <Banner></Banner>

      {/* Models and Cart Tab buttons */}
      <div className="tabs tabs-box justify-center bg-transparent">
        <input type="radio" name="my_tabs_1"
          className={`tab rounded-2xl w-40 ${activeTab === 'models' ? 'bg-linear-to-r from-orange-700 to-orange-400 text-white' : ''}`}
          aria-label="Models"
          defaultChecked
          onClick={() => setActiveTab('models')} />

        <input type="radio" name="my_tabs_1"
          className={`tab rounded-2xl w-40 ${activeTab === 'cart' ? 'bg-linear-to-r from-orange-700 to-orange-400 text-white' : ''}`}
          aria-label={`Cart (${cart.length})`}
          onClick={() => setActiveTab('cart')} />
      </div>

      {
        activeTab === 'models' &&
        <Suspense fallback={<div>Loading...</div>}>
          <Models
            modelsPromise={modelsPromise}
            cart={cart}
            setCart={setCart}
          ></Models>
        </Suspense>
      }

      {
        activeTab === 'cart' &&
        <Cart
          cart={cart}
          setCart={setCart}
        ></Cart>
      }


      <Footer></Footer>

    </>
  )
}

export default App
