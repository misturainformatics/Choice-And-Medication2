import { SearchComp } from '@/components/SearchComp'
import React from 'react'

const SearchPage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Search Medications</h1>
      
      <div className="bg-white p-4 rounded-md w-full">
        <SearchComp />
      </div>
    </div>
  )
}

export default SearchPage