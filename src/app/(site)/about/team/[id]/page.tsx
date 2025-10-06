import React from 'react'
//import { teamMembers } from '@/lib/data/team';
//import Image from 'next/image';
import Link from 'next/link';
//import { notFound } from 'next/navigation';

///type Params = Promise<{ id: string }>



const TeamMemberPage = async () => {

    //const member = teamMembers.find(async m => m.id === (await params).id);

    //if (!member) {
   // notFound();
////}
return (

    <div className="container mx-auto px-4 py-16">
        <Link
            href="/about/team"
            className="inline-flex items-center text-blue-600 mb-8 hover:text-blue-800"
        >
            <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                />
            </svg>
            Back to Team
        </Link>
    </div>
)
}

export default TeamMemberPage







//export async function TeamMemberPages({ params }: { params: Params }) {
//    
//    const member = teamMembers.find(async m => m.id === (await params).id);
//
//    if (!member) {
//        notFound();
//    }
// 
//    return (
//        <div className="container mx-auto px-4 py-16">
{/*  <Link 
                href="/about/team" 
                className="inline-flex items-center text-blue-600 mb-8 hover:text-blue-800"
            >
                <svg 
                    className="w-5 h-5 mr-2" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M15 19l-7-7 7-7"
                    />
                </svg>
                Back to Team
            </Link>

            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="md:flex">
                        <div className="md:flex-shrink-0">
                            <div className="relative h-96 w-full md:w-64">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="p-8">
                            <h1 className="text-3xl font-bold mb-2">{member.name}</h1>
                            <p className="text-xl text-gray-600 mb-4">{member.role}</p>
                            <p className="text-gray-500 mb-6">{member.specialization}</p>
                            
                            <h2 className="text-xl font-semibold mb-3">Biography</h2>
                            <p className="text-gray-700 mb-6">{member.bio}</p>
                            
                            <h2 className="text-xl font-semibold mb-3">Education</h2>
                            {/* <ul className="list-disc list-inside text-gray-700">
                                {member.education.map((edu, index) => (
                                    <li key={index}>{edu}</li>
                                ))}
                            </ul> 
                        </div>
                    </div>
                </div>
            </div> */}
//       </div>
//    );/
//}