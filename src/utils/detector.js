// TENSORFLOW.JS & COCO-SSD WEB DETECTOR UTILS - VERIHIRE AI

// Script CDN endpoints
const TFJS_CDN = 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js';
const COCOSSD_CDN = 'https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js';

let loadingPromise = null;
let loadedModel = null;

/**
 * Dynamically loads script tags into the document body
 * @param {string} src CDN path
 * @returns {Promise} Resolves when script is loaded
 */
function injectScript(src) {
  return new Promise((resolve, reject) => {
    // Check if script is already present
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.tf && src.includes('tf.min.js')) return resolve();
      if (window.cocoSsd && src.includes('coco-ssd.min.js')) return resolve();
      existing.addEventListener('load', resolve);
      existing.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

/**
 * Loads TensorFlow.js, COCO-SSD scripts, and returns initialized model
 * @param {function} onStatusChange Callback for visual updates during loading
 * @returns {Promise<object>} The loaded COCO-SSD model
 */
export async function loadIntegrityDetector(onStatusChange = () => {}) {
  if (loadedModel) return loadedModel;

  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    try {
      // 1. Check if standard dependencies are already globally available
      if (window.tf && window.cocoSsd) {
        onStatusChange('Initializing AI Integrity Engine...');
        loadedModel = await window.cocoSsd.load({ base: 'lite' });
        return loadedModel;
      }

      // 2. Load TensorFlow.js core
      onStatusChange('Loading TensorFlow.js Engine...');
      await injectScript(TFJS_CDN);
      
      // 3. Load COCO-SSD
      onStatusChange('Loading COCO-SSD Spatial Models...');
      await injectScript(COCOSSD_CDN);

      // Verify initialization
      if (!window.cocoSsd) {
        throw new Error('COCO-SSD library failed to initialize globally.');
      }

      // 4. Load the COCO-SSD model (using lightweight 'lite' architecture for extreme browser speed)
      onStatusChange('Configuring Environment Scanning Models...');
      loadedModel = await window.cocoSsd.load({ base: 'lite' });
      
      onStatusChange('AI Environment Scanning Online.');
      return loadedModel;
    } catch (error) {
      loadingPromise = null;
      console.error('AI Environment Monitor Initialization Failed:', error);
      throw error;
    }
  })();

  return loadingPromise;
}

/**
 * Grab a frame from the live video, scale down to 320x240 canvas, and predict objects
 * @param {HTMLVideoElement} videoElement Live video feed
 * @param {object} model Loaded COCO-SSD model
 * @param {HTMLCanvasElement} hiddenCanvas Offscreen canvas for frame resizing
 * @returns {Promise<Array>} List of filtered integrity alerts
 */
export async function runEnvironmentScan(videoElement, model, hiddenCanvas) {
  if (!videoElement || !model || videoElement.readyState < 2) return [];

  const width = videoElement.videoWidth || 640;
  const height = videoElement.videoHeight || 480;

  // Set downscaled dimensions on offscreen canvas for extreme performance
  const targetWidth = 320;
  const targetHeight = 240;
  
  if (hiddenCanvas.width !== targetWidth) {
    hiddenCanvas.width = targetWidth;
    hiddenCanvas.height = targetHeight;
  }

  const ctx = hiddenCanvas.getContext('2d');
  if (!ctx) return [];

  // Draw the current camera frame downscaled onto hidden canvas
  ctx.drawImage(videoElement, 0, 0, targetWidth, targetHeight);

  // Run COCO-SSD predictions on the low-resolution frame
  const predictions = await model.detect(hiddenCanvas);

  // Map predictions to high resolution proportions for rendering bounding boxes
  const scaleX = width / targetWidth;
  const scaleY = height / targetHeight;

  const scaledPredictions = predictions.map(pred => {
    const [x, y, w, h] = pred.bbox;
    return {
      ...pred,
      bbox: [x * scaleX, y * scaleY, w * scaleX, h * scaleY]
    };
  });

  return scaledPredictions;
}

/**
 * Filter predictions and map to specific integrity warning rules
 * @param {Array} predictions List of coco-ssd detections
 * @returns {object} Maps alerts to their rule types and coordinates
 */
export function analyzeEnvironmentDetections(predictions) {
  const alerts = [];
  let personCount = 0;
  let hasPhone = false;
  let hasBook = false;
  let hasScreen = false;

  predictions.forEach(pred => {
    const label = pred.class.toLowerCase();
    const score = pred.score;

    // Minimum confidence threshold of 45% for high-accuracy demo
    if (score < 0.45) return;

    if (label === 'person') {
      personCount++;
    } else if (label === 'cell phone') {
      hasPhone = true;
      alerts.push({
        ruleKey: 'PHONE_DETECTED',
        bbox: pred.bbox,
        label: `Unauthorized Handset (${Math.round(score * 100)}%)`
      });
    } else if (label === 'book') {
      hasBook = true;
      alerts.push({
        ruleKey: 'BOOK_DETECTED',
        bbox: pred.bbox,
        label: `Reference Material (${Math.round(score * 100)}%)`
      });
    } else if (['laptop', 'tv', 'monitor'].includes(label)) {
      hasScreen = true;
      alerts.push({
        ruleKey: 'SCREEN_DETECTED',
        bbox: pred.bbox,
        label: `Secondary Screen (${Math.round(score * 100)}%)`
      });
    }
  });

  // Multiple individuals check
  if (personCount > 1) {
    // Find all 'person' predictions to draw boxes around secondary individuals
    const personDetections = predictions.filter(p => p.class.toLowerCase() === 'person' && p.score >= 0.45);
    
    // Draw bounding boxes around the secondary people (from 2nd person onwards)
    personDetections.slice(1).forEach((p, idx) => {
      alerts.push({
        ruleKey: 'ADDITIONAL_PERSON',
        bbox: p.bbox,
        label: `Extra Individual #${idx + 2} (${Math.round(p.score * 100)}%)`
      });
    });

    if (alerts.filter(a => a.ruleKey === 'ADDITIONAL_PERSON').length === 0) {
      // Fallback overlay coordinate if it didn't grab the bounding box correctly
      alerts.push({
        ruleKey: 'ADDITIONAL_PERSON',
        bbox: [50, 50, 200, 200],
        label: 'Extra Individual Presence'
      });
    }
  }

  return {
    alerts,
    counts: {
      personCount,
      hasPhone,
      hasBook,
      hasScreen
    }
  };
}
