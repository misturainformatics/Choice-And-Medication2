
import { apiClient } from '@/lib/api-client'
//import { Region } from './types'

import RegionList from './components/region-list'

// Add export const dynamic to force dynamic rendering
export const dynamic = 'force-dynamic'

export default async function RegionsPage() {
  //const router = useRouter()
  const regions = await apiClient.get('regions')

  const handleDelete = async (id: number) => {
    "use server"
    if (!confirm('Are you sure you want to delete this region?')) {
      return
    }
    
    try {
      await apiClient.delete(`regions/${id}`)
      //fetchRegions() // Refresh the list
    } catch (err) {
      console.error('Error deleting region:', err)
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the region')
    }
  }
  

  /* const fetchRegions = async () => {
    try {
      setLoading(true)
      //const data = await apiClient.get('regions')
      //console.log("🚀 ~ fetchRegions ~ data:", data)
      //setRegions(data)
    } catch (err) {
      console.error('Error fetching regions:', err)
      setError(err instanceof Error ? err.message : 'An error occurred while fetching regions')
    } finally {
      setLoading(false)
    }
  } */


  /* if (loading) {
    return <div className="p-6">Loading regions...</div>
  } */

  return (
    <RegionList regions={regions} onDelete={handleDelete} />
  )
}