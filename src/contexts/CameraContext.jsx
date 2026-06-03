import React, { createContext, useContext, useState, useEffect } from 'react';

const CameraContext = createContext(null);

export function CameraProvider({ children }) {
  const [cameras, setCameras] = useState([]);
  const [selectedCameraId, setSelectedCameraId] = useState(() => localStorage.getItem('app_cameraId') || '');
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    async function loadCameras() {
      try {
        // Request initial permission to enumerate labeled devices
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setPermissionGranted(true);
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(d => d.kind === 'videoinput');
        setCameras(videoDevices);
        
        if (videoDevices.length > 0 && !selectedCameraId) {
          setSelectedCameraId(videoDevices[0].deviceId);
        }
        
        // Stop the initial stream immediately
        stream.getTracks().forEach(t => t.stop());
      } catch (err) {
        console.error("Camera access denied or failed", err);
        setPermissionGranted(false);
      }
    }
    loadCameras();
    
    // Listen for device changes (e.g. plugging in a webcam)
    navigator.mediaDevices.addEventListener('devicechange', loadCameras);
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', loadCameras);
    };
  }, [selectedCameraId]);

  useEffect(() => {
    if (selectedCameraId) {
      localStorage.setItem('app_cameraId', selectedCameraId);
    }
  }, [selectedCameraId]);

  return (
    <CameraContext.Provider value={{ cameras, selectedCameraId, setSelectedCameraId, permissionGranted }}>
      {children}
    </CameraContext.Provider>
  );
}

export const useCamera = () => useContext(CameraContext);
