"use client"
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { MultiSelect } from '@/components/ui/multi-select';

// Define all necessary types directly in the file
interface SideEffect {
  id: number;
  name: string;
  description: string;
}

interface Frequency {
  id: number;
  name: string;
  description: string;
}

interface Severity {
  id: number;
  name: string;
  description: string;
  level: number;
}

interface SideEffectAction {
  id: number;
  text: string;
}

interface MedicationSideEffect {
  id: number;
  medication_id: number;
  side_effect_id: number;
  frequency_id: number;
  severity_id: number;
  notes?: string;
  side_effect?: SideEffect;
  frequency?: Frequency;
  severity?: Severity;
  side_effect_actions?: SideEffectAction[];
}

// Create a simple API client that uses fetch directly
const simpleApiClient = {
  async get(endpoint: string) {
    const response = await fetch(`https://v2.misturadevelopment.org/api/${endpoint}`);
    return response.json();
  },
  
  async post(endpoint: string, data: Record<string, unknown>) {
    const response = await fetch(`https://v2.misturadevelopment.org/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },
  
  async delete(endpoint: string) {
    const response = await fetch(`https://v2.misturadevelopment.org/api/${endpoint}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};

// Simple GoBack component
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
  );
};

// Plus Icon Component
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

// Button component


// Tag component (replaces Chip)
const Tag = ({ 
  label, 
  size = 'small', 
  color = 'default' 
}: {
  label: string;
  size?: 'small' | 'medium';
  color?: string;
}) => {
  // Define colors
  const colorMap: Record<string, React.CSSProperties> = {
    default: { backgroundColor: '#e0e0e0', color: '#333' },
    primary: { backgroundColor: '#e3f2fd', color: '#1976d2' },
    error: { backgroundColor: '#ffebee', color: '#d32f2f' },
    info: { backgroundColor: '#e3f2fd', color: '#1976d2' },
    success: { backgroundColor: '#e8f5e9', color: '#388e3c' },
    warning: { backgroundColor: '#fff3e0', color: '#f57c00' }
  };

  const style = {
    padding: size === 'small' ? '2px 8px' : '4px 12px',
    borderRadius: '16px',
    fontSize: size === 'small' ? '12px' : '14px',
    display: 'inline-block',
    ...colorMap[color] || colorMap.default
  };

  return <span style={style}>{label}</span>;
};

const MedicationSideEffects = () => {
  const params = useParams();
  const medicationId = params.id as string;

  // State for assigned side effects
  const [assignedSideEffects, setAssignedSideEffects] = useState<MedicationSideEffect[]>([]);
  const [loadingAssigned, setLoadingAssigned] = useState(true);
  const [errorAssigned, setErrorAssigned] = useState<string | null>(null);

  // State for available options
  const [sideEffects, setSideEffects] = useState<SideEffect[]>([]);
  const [frequencies, setFrequencies] = useState<Frequency[]>([]);
  const [severities, setSeverities] = useState<Severity[]>([]);
  const [sideEffectActions, setSideEffectActions] = useState<SideEffectAction[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  // State for form
  const [selectedSideEffectId, setSelectedSideEffectId] = useState<number | null>(null);
  const [selectedFrequencyId, setSelectedFrequencyId] = useState<number | null>(null);
  const [selectedSeverityId, setSelectedSeverityId] = useState<number | null>(null);
  const [selectedActionIds, setSelectedActionIds] = useState<number[]>([]);
  const [notes, setNotes] = useState<string>('');
  const [showAddPanel, setShowAddPanel] = useState(false);

  // Fetch assigned side effects
  useEffect(() => {
    const fetchAssignedSideEffects = async () => {
      try {
        setLoadingAssigned(true);
        const response = await simpleApiClient.get(`medications/${medicationId}/side-effects`);
        setAssignedSideEffects(response.data || []);
        setErrorAssigned(null);
      } catch (error) {
        console.error('Error fetching assigned side effects:', error);
        setErrorAssigned('Failed to load assigned side effects');
      } finally {
        setLoadingAssigned(false);
      }
    };

    fetchAssignedSideEffects();
  }, [medicationId]);

  // Fetch available options
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setLoadingOptions(true);
        
        // Fetch all options in parallel
        const [sideEffectsResponse, frequenciesResponse, severitiesResponse, actionsResponse] = await Promise.all([
          simpleApiClient.get('side-effects?all=true'),
          simpleApiClient.get('frequencies'),
          simpleApiClient.get('severities'),
          simpleApiClient.get('side-effect-actions')
        ]);

        setSideEffects(sideEffectsResponse || []);
        setFrequencies(frequenciesResponse || []);
        setSeverities(severitiesResponse || []);
        setSideEffectActions(actionsResponse.data || []);
      } catch (error) {
        console.error('Error fetching options:', error);
      } finally {
        setLoadingOptions(false);
      }
    };

    fetchOptions();
  }, []);

  // Delete assigned side effect
  const handleDeleteSideEffect = async (medicationSideEffectId: number) => {
    try {
      await simpleApiClient.delete(`medications/${medicationId}/side-effects/${medicationSideEffectId}`);
      setAssignedSideEffects(prev => 
        prev.filter(item => item.id !== medicationSideEffectId)
      );
    } catch (error) {
      console.error('Error deleting side effect:', error);
      alert('Failed to delete side effect');
    }
  };

  // Add new side effect
  const handleAddSideEffect = async () => {
    if (!selectedSideEffectId || !selectedFrequencyId || !selectedSeverityId || selectedActionIds.length === 0) {
      alert('Please select all required fields');
      return;
    }

    try {
      const newSideEffect = {
        side_effect_id: selectedSideEffectId,
        frequency_id: selectedFrequencyId,
        severity_id: selectedSeverityId,
        side_effect_action_ids: selectedActionIds,
        medication_id: medicationId,
        notes
      };
      console.log("🚀 ~ handleAddSideEffect ~ newSideEffect:", newSideEffect)
      
      const response = await simpleApiClient.post(`medications/${medicationId}/side-effects`, newSideEffect);
      
      // Add the newly created side effect to the list
      const createdSideEffect = response.data;
      
      // Populate nested objects for the new side effect
      createdSideEffect.side_effect = sideEffects.find(se => se.id === selectedSideEffectId);
      createdSideEffect.frequency = frequencies.find(f => f.id === selectedFrequencyId);
      createdSideEffect.severity = severities.find(s => s.id === selectedSeverityId);
      createdSideEffect.side_effect_actions = sideEffectActions.filter(a => selectedActionIds.includes(a.id));
      
      setAssignedSideEffects(prev => [...prev, createdSideEffect]);
      
      // Reset form and hide add panel
      resetForm();
      setShowAddPanel(false);
    } catch (error) {
      console.error('Error adding side effect:', error);
      alert('Failed to add side effect');
    }
  };

  // Reset form
  const resetForm = () => {
    setSelectedSideEffectId(null);
    setSelectedFrequencyId(null);
    setSelectedSeverityId(null);
    setSelectedActionIds([]);
    setNotes('');
  };

  // Get severity color based on level
  const getSeverityColor = (level: number) => {
    if (level <= 2) return 'success';
    if (level <= 4) return 'warning';
    return 'error';
  };

  // Style for elements
  const styles = {
    container: {
      padding: '24px'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px'
    },
    titleContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold'
    },
    panelContainer: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '16px',
      width: '100%'
    },
    panel: {
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      backgroundColor: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    leftPanel: {
      width: showAddPanel ? '50%' : '100%'
    },
    rightPanel: {
      width: '50%'
    },
    panelTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    panelHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    sideEffectItem: {
      padding: '16px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      marginBottom: '16px',
      backgroundColor: '#fafafa',
      transition: 'background-color 0.2s ease'
    },
    sideEffectItemHover: {
      backgroundColor: '#f5f5f5'
    },
    sideEffectHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '8px'
    },
    sideEffectName: {
      fontSize: '16px',
      fontWeight: 'bold'
    },
    tagsContainer: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '8px',
      marginBottom: '8px'
    },
    tagLabel: {
      fontSize: '12px',
      color: '#666',
      marginRight: '4px'
    },
    notesText: {
      fontSize: '14px',
      fontStyle: 'italic',
      color: '#666'
    },
    formGroup: {
      marginBottom: '16px'
    },
    formLabel: {
      display: 'block',
      marginBottom: '4px',
      fontWeight: 'bold',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '8px 12px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '14px'
    },
    textarea: {
      width: '100%',
      padding: '8px 12px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '14px',
      minHeight: '80px',
      resize: 'vertical' as const
    },
    formActions: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '10px',
      marginTop: '24px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleContainer}>
          <GoBack title="Medications" />
          <h1 style={styles.title}>Medication Side Effects</h1>
        </div>
        <Button
          variant="secondary"
          color="primary"
          onClick={() => setShowAddPanel(true)}
          
        >
          Add Side Effect
        </Button>
      </div>

      <div style={styles.panelContainer}>
        {/* Left Panel: Assigned Side Effects */}
        <div style={{ ...styles.panel, ...styles.leftPanel }}>
          <div style={styles.panelHeader}>
            <h2 style={styles.panelTitle}>Assigned Side Effects</h2>
          </div>
          
          {loadingAssigned ? (
            <p>Loading assigned side effects...</p>
          ) : errorAssigned ? (
            <p style={{ color: 'red' }}>{errorAssigned}</p>
          ) : assignedSideEffects.length === 0 ? (
            <p>No side effects assigned yet.</p>
          ) : (
            <div>
              {assignedSideEffects.map((item) => (
                <div 
                  key={item.id} 
                  style={styles.sideEffectItem}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = styles.sideEffectItemHover.backgroundColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = styles.sideEffectItem.backgroundColor;
                  }}
                >
                  <div style={styles.sideEffectHeader}>
                    <h3 style={styles.sideEffectName}>
                      {item.side_effect?.name || 'Unknown Side Effect'}
                    </h3>
                    <Button
                      variant="destructive"
                      color="error"
                      onClick={() => handleDeleteSideEffect(item.id)}
                    >
                      Remove
                    </Button>
                  </div>
                  
                  <div style={styles.tagsContainer}>
                    <div style={{ display: 'flex', alignItems: 'center', marginRight: '12px' }}>
                      <span style={styles.tagLabel}>Frequency:</span>
                      <Tag
                        label={item.frequency?.name || 'Unknown'}
                        size="small"
                        color="primary"
                      />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', marginRight: '12px' }}>
                      <span style={styles.tagLabel}>Severity:</span>
                      <Tag
                        label={item.severity?.name || 'Unknown'}
                        size="small"
                        color={getSeverityColor(item.severity?.level || 0)}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={styles.tagLabel}>Actions:</span>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {(item.side_effect_actions || []).map((action) => (
                          <Tag
                            key={action.id}
                            label={action.text}
                            size="small"
                            color="info"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {item.notes && (
                    <p style={styles.notesText}>
                      Notes: {item.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel: Add New Side Effect */}
        {showAddPanel && (
          <div style={{ ...styles.panel, ...styles.rightPanel }}>
            <div style={styles.panelHeader}>
              <h2 style={styles.panelTitle}>Add New Side Effect</h2>
              <Button
                onClick={() => {
                  resetForm();
                  setShowAddPanel(false);
                }}
              >
                Cancel
              </Button>
            </div>
            
            {loadingOptions ? (
              <p>Loading options...</p>
            ) : (
              <div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>
                    Side Effect *
                  </label>
                  <select
                    style={styles.input}
                    value={selectedSideEffectId || ''}
                    onChange={(e) => setSelectedSideEffectId(parseInt(e.target.value))}
                  >
                    <option value="">Select a side effect</option>
                    {sideEffects.map(sideEffect => (
                      <option key={sideEffect.id} value={sideEffect.id}>
                        {sideEffect.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>
                    Frequency *
                  </label>
                  <select
                    style={styles.input}
                    value={selectedFrequencyId || ''}
                    onChange={(e) => setSelectedFrequencyId(parseInt(e.target.value))}
                  >
                    <option value="">Select a frequency</option>
                    {frequencies.map(frequency => (
                      <option key={frequency.id} value={frequency.id}>
                        {frequency.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>
                    Severity *
                  </label>
                  <select
                    style={styles.input}
                    value={selectedSeverityId || ''}
                    onChange={(e) => setSelectedSeverityId(parseInt(e.target.value))}
                  >
                    <option value="">Select a severity</option>
                    {severities.map(severity => (
                      <option key={severity.id} value={severity.id}>
                        {severity.name} (Level: {severity.level})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>
                    Actions *
                  </label>
                  <MultiSelect
                    options={sideEffectActions.map((action) => ({ label: action.text, value: String(action.id) }))}
                    defaultValue={selectedActionIds.map(String)}
                    onValueChange={(values) => setSelectedActionIds(values.map((v) => parseInt(v, 10)))}
                    placeholder="Select actions"
                    className="bg-white w-full"
                  />
                </div>
                
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>
                    Notes (Optional)
                  </label>
                  <textarea
                    style={styles.textarea}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any additional notes"
                  />
                </div>
                
                <div style={styles.formActions}>
                  <Button
                    color="primary"
                    style={{ width: '100%' }}
                    onClick={handleAddSideEffect}
                  >
                    Add Side Effect
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationSideEffects;
