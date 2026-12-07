let isLoaded = false;
let loadPromise = null;
let faceApiPromise = null;

const LOCAL_MODEL_URL = '/models';
const CDN_MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';

/**
 * Lazily imports @vladmandic/face-api so TensorFlow.js is never bundled
 * into the public entry chunk or non-biometric routes.
 */
export const getFaceApi = () => {
  if (!faceApiPromise) {
    faceApiPromise = import('@vladmandic/face-api').catch((err) => {
      faceApiPromise = null;
      throw err;
    });
  }
  return faceApiPromise;
};

/**
 * Loads essential face-api models with singleton caching and parallel fetches.
 * Subsequent calls return instantly without re-fetching from network or disk.
 */
export const loadEssentialFaceModels = () => {
  if (isLoaded) {
    return Promise.resolve(true);
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = (async () => {
    const faceapi = await getFaceApi();
    const faceapi = await loadFaceApi();
    try {
      // Parallel fetch from local public/models
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(LOCAL_MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(LOCAL_MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(LOCAL_MODEL_URL)
      ]);
      // Background-load fallback ssdMobilenetv1 without blocking
      faceapi.nets.ssdMobilenetv1.loadFromUri(LOCAL_MODEL_URL).catch(() => { });
      isLoaded = true;
      return true;
    } catch (localErr) {
      console.warn('Local biometric models failed, falling back to CDN:', localErr);
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(CDN_MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(CDN_MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(CDN_MODEL_URL)
        ]);
        faceapi.nets.ssdMobilenetv1.loadFromUri(CDN_MODEL_URL).catch(() => { });
        isLoaded = true;
        return true;
      } catch (cdnErr) {
        console.error('All biometric model sources failed:', cdnErr);
        loadPromise = null; // allow retry
        throw cdnErr;
      }
    }
  })().catch((error) => {
    loadPromise = null;
    throw error;
  });

  return loadPromise;
};

const loadFaceApi = () => {
  if (!faceApiPromise) {
    faceApiPromise = import('@vladmandic/face-api').catch((error) => {
      faceApiPromise = null;
      throw error;
    });
  }
  return faceApiPromise;
};

export const areFaceModelsLoaded = () => isLoaded;

/**
 * Idle-time preloader to warm up face recognition models in background
 */
export const preloadFaceModelsInBackground = () => {
  if (isLoaded || loadPromise) return;
  if (typeof window !== 'undefined') {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => {
        loadEssentialFaceModels().catch(() => { });
      });
    } else {
      setTimeout(() => {
        loadEssentialFaceModels().catch(() => { });
      }, 1000);
    }
  }
};
