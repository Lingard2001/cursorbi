import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Chip,
  Button
} from '@mui/material';
import {
  ExpandMore,
  ExpandLess,
  TableChart,
  Storage,
  Visibility
} from '@mui/icons-material';

const UniversalDatasetsSidebar = ({ 
  open, 
  onClose, 
  datasets = [], 
  selectedDataset, 
  onDatasetSelect,
  position = 'right', // 'right' or 'left'
  showCloseButton = true // Show close button or not
}) => {
  const [expandedDatasets, setExpandedDatasets] = useState({});

  const toggleDatasetExpansion = (datasetId) => {
    setExpandedDatasets(prev => ({
      ...prev,
      [datasetId]: !prev[datasetId]
    }));
  };

  const sidebarStyle = {
    position: 'fixed',
    [position]: 0,
    top: '80px',
    width: '300px',
    height: 'calc(100vh - 80px)',
    backgroundColor: '#fff',
    borderLeft: position === 'right' ? '1px solid #e0e0e0' : 'none',
    borderRight: position === 'left' ? '1px solid #e0e0e0' : 'none',
    boxShadow: position === 'right' ? '-2px 0 8px rgba(0,0,0,0.1)' : '2px 0 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    zIndex: 1000,
    transform: open ? 'translateX(0)' : `translateX(${position === 'right' ? '100%' : '-100%'})`,
    transition: 'transform 0.3s ease-in-out'
  };

  if (!open) return null;

  return (
    <Box sx={sidebarStyle}>
      {/* Header */}
      <Box sx={{
        p: 2,
        borderBottom: '1px solid #e0e0e0',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
          📊 Datasetlar ({datasets.length})
        </Typography>
        {showCloseButton && onClose && (
          <Button
            size="small"
            onClick={onClose}
            sx={{ minWidth: 'auto', p: 0.5 }}
          >
            ✕
          </Button>
        )}
      </Box>
      
      {/* Content */}
      <Box sx={{
        height: 'calc(100% - 60px)',
        overflow: 'auto',
        p: 1
      }}>
        {datasets.length > 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {datasets.map((dataset, index) => (
              <Card
                key={dataset._id}
                elevation={1}
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  border: selectedDataset?._id === dataset._id ? '2px solid #1976d2' : '1px solid #e0e0e0',
                  backgroundColor: selectedDataset?._id === dataset._id ? '#e3f2fd' : '#fff',
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    borderColor: '#1976d2'
                  }
                }}
                onClick={() => onDatasetSelect && onDatasetSelect(dataset)}
              >
                {/* Dataset Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Storage sx={{ fontSize: 20, color: '#1976d2' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, flex: 1 }}>
                    {dataset.name}
                  </Typography>
                </Box>
                
                {/* Dataset Stats */}
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <Chip
                    label={`${dataset.rows.length} qator`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    label={`${dataset.columns.length} ustun`}
                    size="small"
                    color="secondary"
                    variant="outlined"
                  />
                </Box>
                
                {/* Columns Section */}
                <Box sx={{ mt: 1 }}>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1, 
                      cursor: 'pointer',
                      p: 1,
                      borderRadius: 1,
                      backgroundColor: '#f8f9fa',
                      border: '1px solid #e0e0e0',
                      '&:hover': {
                        backgroundColor: '#e3f2fd',
                        borderColor: '#1976d2'
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDatasetExpansion(dataset._id);
                    }}
                  >
                    <TableChart sx={{ fontSize: 16, color: '#1976d2' }} />
                    <Typography variant="caption" color="text.secondary" sx={{ flex: 1 }}>
                      Ustunlar ({dataset.columns.length})
                    </Typography>
                    {expandedDatasets[dataset._id] ? (
                      <ExpandLess sx={{ fontSize: 18, color: '#1976d2' }} />
                    ) : (
                      <ExpandMore sx={{ fontSize: 18, color: '#1976d2' }} />
                    )}
                  </Box>
                  
                  {expandedDatasets[dataset._id] && (
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: 0.5,
                      maxHeight: '120px',
                      overflow: 'auto',
                      p: 1,
                      backgroundColor: '#f8f9fa',
                      borderRadius: 1,
                      border: '1px solid #e0e0e0',
                      mt: 0.5
                    }}>
                      {dataset.columns.map((column, colIndex) => (
                        <Box key={colIndex} sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          p: 1,
                          borderRadius: 1,
                          backgroundColor: '#fff',
                          border: '1px solid #e0e0e0',
                          '&:hover': {
                            backgroundColor: '#f5f5f5',
                            borderColor: '#1976d2'
                          }
                        }}>
                          <Visibility sx={{ fontSize: 14, color: '#666' }} />
                          <Typography variant="caption" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                            {column}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </Card>
            ))}
          </Box>
        ) : (
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            textAlign: 'center',
            p: 3
          }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              📊 Dataset yo'q
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ma'lumotlarni ko'rish uchun avval dataset yuklang
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default UniversalDatasetsSidebar;
