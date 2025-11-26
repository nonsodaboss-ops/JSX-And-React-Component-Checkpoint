import Name from "./components/name"
import Price from "./components/price"
import Description from "./components/Description"
import Image from "./components/Image"
import React from "react"

function App() {
  const firstName = "Ahmed";


  return (
    <div>
      <div className="p-5 shadow-xl w-90 ml-20 mt-20 rounded-lg">
        <Image />
        <Name />
        <Description/>
        <Price />
      </div>
      <p className="mt-5 ml-20">Hello {firstName ? firstName: "there!"}</p>
        {firstName && (
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.J6biGVVwvFxtGztUncZmqgHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Welcome"
          className="ml-20 mt-3 rounded shadow"
        />
      )}
    </div>
  )
}

export default App
