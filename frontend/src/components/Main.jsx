import React, { useState } from 'react'
import { Search } from 'lucide-react' // make sure you have lucide-react installed
import axios from 'axios'

const Main = () => {
  const [url,setUrl]=useState("")
  const[summary,setSummary]=useState("")

  const searchHandle=async()=>{
    axios.post("http://127.0.0.1:8000/summary",{url})
    .then(res=>setSummary(res.data.summary))
    .catch(err=>console.log(err))
  }

  const handleKeyDown=(e)=>{
    if(e.key="Enter"){
      e.preventDefault()
      searchHandle()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-10 flex flex-col items-center">
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">Podcast Summarizer</h2>

        {/* Input with search icon */}
        <form className="w-full flex flex-col gap-4 items-center mb-10 relative">
          <label htmlFor="url" className="self-start text-gray-700 mb-1 font-medium">
            Enter URL:
          </label>

          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              id="url"
              value={url}
              onChange={(e)=>setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              type="text"
              placeholder="Search or paste podcast URL..."
              className="w-full pl-10 pr-4 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
            />
          </div>
        </form>

        <h3 className="mb-2 text-lg font-semibold text-purple-700">Summary</h3>
       {summary && <div className="bg-purple-50 border border-purple-200 rounded-md p-6 text-gray-700">
        {summary}
        </div>}
      </div>
    </div>
  )
}

export default Main
