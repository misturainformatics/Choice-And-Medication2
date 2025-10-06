import { teamMembers } from '@/lib/data/team';
import Image from 'next/image';
import Link from 'next/link';

export default function TeamPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-center mb-12">Our Team</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member) => (
                    <Link 
                        href={`/about/team/${member.id}`} 
                        key={member.id}
                        className="group"
                    >
                        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
                            <div className="relative h-64 w-full">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h2 className="text-xl font-semibold group-hover:text-blue-600 transition-colors">
                                    {member.name}
                                </h2>
                                <p className="text-gray-600">{member.role}</p>
                                <p className="text-gray-500 mt-2">{member.specialization}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}