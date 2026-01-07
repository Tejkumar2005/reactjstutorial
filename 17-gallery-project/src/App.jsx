import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=35`
    )
    setUserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = (
    <h3 className="text-gray-400 text-xs absolute top-1/2 left-1/2 
    -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  )

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => (
      <div key={idx}>
        <Card elem={elem} />
      </div>
    ))
  }

  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">

      {/* IMAGE GRID */}
      <div className="flex flex-wrap gap-4">
        {printUserData}
      </div>

      {/* PAGINATION */}
      <div className="flex text-sm justify-center gap-6 items-center p-4">
        <button
          className="bg-amber-400 active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => {
            if (index > 1) {
              setUserData([])
              setIndex(index - 1)
            }
          }}
        >
          Prev
        </button>
          <h4>page {index}</h4>
        <button
          className="bg-amber-400 active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => {
            setUserData([])
            setIndex(index + 1)
          }}
        >
          Next
        </button>
      </div>

    </div>
  )
}

export default App
