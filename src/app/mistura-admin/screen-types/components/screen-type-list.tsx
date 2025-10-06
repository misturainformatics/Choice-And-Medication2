"use client"
import React from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { ScreenType } from '../../regions/types'


interface ScreenTypeListProps {
  screenTypes: ScreenType[];
  handleDelete: (id: number) => void;
}

const ScreenTypeList = ({screenTypes, handleDelete}: ScreenTypeListProps) => {
  const router = useRouter()
  //const { data: session, status } = useSession()
  //const [screenTypes, setScreenTypes] = useState<ScreenType[]>([])
  //const [loading, setLoading] = useState(true)
  const [error] = useState<string | null>(null)

  //return <pre>{JSON.stringify(screenTypes, null, 2)}</pre>
  return (
    <div>
      <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Screen Types</h1>
        <Button onClick={() => router.push('/mistura-admin/screen-types/new')}>
          Add Screen Type
        </Button>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md mb-4">
          {error}
        </div>
      )}

      <div className="border rounded-md">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 font-medium">Name</th>
              <th className="text-left p-4 font-medium">Description</th>
              <th className="text-left p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {screenTypes.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center p-8 text-muted-foreground">
                  No screen types found
                </td>
              </tr>
            ) : (
              screenTypes.map((screenType) => (
                <tr key={screenType.id} className="border-t">
                  <td className="p-4">{screenType.name}</td>
                  <td className="p-4">{screenType.description || '-'}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/mistura-admin/screen-types/${screenType.id}/edit`)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(screenType.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  )
}

export default ScreenTypeList