# Medication Search Feature

This feature provides a comprehensive search interface for medications with real-time suggestions and detailed views.

## Features

- **Real-time Search**: Get instant suggestions as you type
- **Keyboard Navigation**: Use arrow keys to navigate through suggestions
- **Debounced API Calls**: Optimized performance with 300ms debounce
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode Support**: Fully compatible with dark/light themes
- **Accessibility**: Full keyboard navigation and screen reader support

## Components

### 1. MedicationSearch Component
- **Location**: `src/components/MedicationSearch.tsx`
- **Purpose**: Main search interface with dropdown suggestions
- **Features**:
  - Real-time search with debouncing
  - Keyboard navigation (Arrow keys, Enter, Escape)
  - Click outside to close
  - Loading states and error handling
  - Highlighted search matches
  - Customizable max suggestions

### 2. MedicationDetails Component
- **Location**: `src/components/MedicationDetails.tsx`
- **Purpose**: Display detailed information about selected medication
- **Features**:
  - Clean card layout
  - Formatted dates
  - Close functionality

### 3. useMedicationSearch Hook
- **Location**: `src/hooks/useMedicationSearch.ts`
- **Purpose**: Custom hook for medication search logic
- **Features**:
  - API integration
  - State management
  - Debounced search
  - Error handling

## API Integration

### Endpoint
- **URL**: `/api/medications`
- **Method**: GET
- **Response**: Array of medication objects

### Medication Object Structure
```typescript
interface Medication {
  id: number;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}
```

## Setup Instructions

1. **Environment Variables**
   Create a `.env.local` file with:
   ```
   LARAVEL_API_BASE=http://localhost:8000/api
   ```

2. **Laravel API**
   Ensure your Laravel API is running on the specified port with the following endpoints:
   - `GET /api/medications` - Get all medications
   - `GET /api/medications/{name}` - Get specific medication

3. **Start the Application**
   ```bash
   npm run dev
   ```

## Usage

1. **Basic Search**
   - Type in the search bar to see suggestions
   - Search works on both medication name and description

2. **Navigation**
   - Use ↑/↓ arrow keys to navigate suggestions
   - Press Enter to select a medication
   - Press Escape to close suggestions
   - Click outside to close suggestions

3. **View Details**
   - Click on any suggestion to view detailed information
   - Close details view using the X button

## Customization

### Search Component Props
```typescript
interface MedicationSearchProps {
  onMedicationSelect?: (medication: Medication) => void;
  placeholder?: string;
  maxSuggestions?: number;
}
```

### Styling
- Uses Tailwind CSS with custom CSS variables
- Supports dark/light themes
- Custom animations for smooth interactions
- Responsive design breakpoints

## Performance Optimizations

- **Debouncing**: 300ms delay to reduce API calls
- **Memoization**: Optimized re-renders with useCallback
- **Lazy Loading**: Suggestions are limited to prevent performance issues
- **Error Boundaries**: Graceful error handling

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Proper ARIA labels and roles
- **Focus Management**: Clear focus indicators
- **High Contrast**: Works with system accessibility settings

## Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Check if Laravel API is running
   - Verify LARAVEL_API_BASE environment variable
   - Check CORS settings in Laravel

2. **No Search Results**
   - Verify medications exist in the database
   - Check API endpoint returns data
   - Check browser network tab for errors

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check if custom CSS variables are loaded
   - Verify theme provider is set up

### Debug Mode
Enable debug logging by adding to your component:
```typescript
console.log('Search term:', searchTerm);
console.log('Filtered medications:', filteredMedications);
```

## Future Enhancements

- Advanced filtering options
- Medication categories
- Favorites functionality
- Export search results
- Search history
- Autocomplete suggestions based on user behavior