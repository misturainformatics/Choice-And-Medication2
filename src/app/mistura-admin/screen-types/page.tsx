import { apiClient } from "@/lib/api-client"
import ScreenTypeList from "./components/screen-type-list"
import AdminPageMenu from "../components/admin-page-menu"

// Add export const dynamic to force dynamic rendering
export const dynamic = 'force-dynamic'

export default async function ScreenTypesPage() {
  

  //const fetchScreenTypes = async () => {
    const response  = await apiClient.get('screen-types')
  //}

  const handleDelete = async (id: number) => {
    "use server"
    if (!confirm('Are you sure you want to delete this screen type?')) {
      return
    }
    
    try {
      const response = await apiClient.delete(`screen-types/${id}`)
      
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }
      
      //fetchScreenTypes() // Refresh the list
    } catch (err) {
      console.error('Error deleting screen type:', err)
      alert(err instanceof Error ? err.message : 'An error occurred while deleting the screen type')
    }
  }

  
  return (
    <div className="container mx-auto px-4">
      <AdminPageMenu title="Manage screen types" subtitle="Screen Types" actionHref="/mistura-admin/screen-types/new" actionLabel="Add New" />
      <ScreenTypeList screenTypes={response} handleDelete={handleDelete} />
    </div>
  )
}