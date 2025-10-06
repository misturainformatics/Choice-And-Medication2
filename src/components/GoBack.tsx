"use client"
import React from 'react'
import { useRouter } from 'next/navigation';

const GoBack = ({ title }: { title: string }) => {
  const router = useRouter();
  return (
    <div>
      <button
                onClick={() => router.back()}
                className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
            >
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 mr-2" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M15 19l-7-7 7-7" 
                    />
                </svg>
                Back to {title}
            </button>
    </div>
  )
}

export default GoBack