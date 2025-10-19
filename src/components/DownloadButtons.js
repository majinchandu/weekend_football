import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FaDownload, FaImage, FaFilePdf } from 'react-icons/fa';
import '../styles/DownloadButtons.css';

const DownloadButtons = ({ teamSize, team1Formation, team2Formation }) => {
  const [isCapturing, setIsCapturing] = useState(false);

  const captureField = async () => {
    const fieldElement = document.querySelector('.football-field');
    if (!fieldElement) {
      alert('Field not found!');
      return null;
    }

    try {
      // Capture the field
      const canvas = await html2canvas(fieldElement, {
        backgroundColor: '#1a1a2e',
        scale: 2, // Higher quality
        logging: false,
        useCORS: true,
      });
      return canvas;
    } catch (error) {
      console.error('Error capturing field:', error);
      alert('Failed to capture field. Please try again.');
      return null;
    }
  };

  const downloadAsImage = async () => {
    setIsCapturing(true);
    const canvas = await captureField();
    
    if (canvas) {
      // Convert canvas to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().split('T')[0];
        link.download = `football-formation-${teamSize}-${timestamp}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      });
    }
    
    setIsCapturing(false);
  };

  const downloadAsPDF = async () => {
    setIsCapturing(true);
    const canvas = await captureField();
    
    if (canvas) {
      const imgData = canvas.toDataURL('image/png');
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      
      // Add metadata
      const timestamp = new Date().toISOString().split('T')[0];
      pdf.save(`football-formation-${teamSize}-${timestamp}.pdf`);
    }
    
    setIsCapturing(false);
  };

  return (
    <div className="download-buttons-container">
      <h3>📸 Export Formation</h3>
      <div className="download-buttons">
        <button 
          onClick={downloadAsImage} 
          disabled={isCapturing}
          className="download-btn image-btn"
          title="Download as PNG image"
        >
          <FaImage /> {isCapturing ? 'Capturing...' : 'Download Image'}
        </button>
        <button 
          onClick={downloadAsPDF} 
          disabled={isCapturing}
          className="download-btn pdf-btn"
          title="Download as PDF"
        >
          <FaFilePdf /> {isCapturing ? 'Generating...' : 'Download PDF'}
        </button>
      </div>
      <p className="download-info">
        {team1Formation && `Team 1: ${team1Formation}`}
        {team1Formation && team2Formation && ' | '}
        {team2Formation && `Team 2: ${team2Formation}`}
      </p>
    </div>
  );
};

export default DownloadButtons;

