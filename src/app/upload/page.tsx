'use client';

import { useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function UploadPage() {
  const [image, setImage] = useState<File | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const searchParams = useSearchParams();
  const room = searchParams.get('room');
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('No se pudo acceder a la cámara.');
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d')?.drawImage(video, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'captured.jpg', { type: 'image/jpeg' });
          setImage(file);
          setIsCapturing(false);
          // Stop camera
          const stream = video.srcObject as MediaStream;
          stream?.getTracks().forEach(track => track.stop());
        }
      });
    }
  };

  const handleSubmit = () => {
    if (image) {
      const url = URL.createObjectURL(image);
      localStorage.setItem('uploadedImage', url);
      router.push(`/catalog?room=${room}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Sube o captura una foto de tu {room}</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="mb-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mb-2"
            />
            <p className="text-gray-600">O</p>
            <button
              onClick={startCamera}
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            >
              Capturar con cámara
            </button>
          </div>
          {isCapturing && (
            <div className="mb-4">
              <video ref={videoRef} autoPlay className="w-full max-w-sm mx-auto"></video>
              <button
                onClick={captureImage}
                className="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Tomar foto
              </button>
            </div>
          )}
          <canvas ref={canvasRef} className="hidden"></canvas>
          <button
            onClick={handleSubmit}
            disabled={!image}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
        <div className="mt-8">
          <Link href="/room" className="text-blue-500 hover:text-blue-700">← Volver a selección de habitación</Link>
        </div>
      </div>
    </div>
  );
}