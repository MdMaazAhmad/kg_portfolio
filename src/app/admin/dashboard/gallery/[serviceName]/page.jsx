'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Upload, Trash2, GalleryHorizontal, ImageIcon } from 'lucide-react';

const MediaPreview = ({ item, apiUrl, className = '' }) => {
if (!item?.file_path) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <ImageIcon size={32} />
            <span className="mt-2 text-sm">No media uploaded</span>
        </div>
    );
}
const src = `${apiUrl}${item.file_path}`;
return item.media_type === 'video' ? (
    <video src={src} controls className={`w-full h-full rounded-md object-contain ${className}`} />
) : (
    <img src={src} alt={item.position} className={`w-full h-full rounded-md object-cover ${className}`} />
);
};

const GalleryAdminPanel = () => {
const [servicePositions, setServicePositions] = useState({});
const [media, setMedia] = useState([]);
const [selectedPosition, setSelectedPosition] = useState('');
const [file, setFile] = useState(null);
const [loading, setLoading] = useState(false);
const fileInputRef = useRef(null);

const params = useParams();
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const serviceName = useMemo(() => {
    const name = params.serviceName;
    return Array.isArray(name) ? name[0] : name;
}, [params.serviceName]);

const apiServiceName = useMemo(() => serviceName?.replace(/-/g, '_') || '', [serviceName]);
const displayServiceName = useMemo(() => serviceName?.replace(/-/g, ' ') || 'Service', [serviceName]);

const fetchData = useCallback(async () => {
    if (!apiServiceName) return;
    try {
        const [positionsRes, mediaRes] = await Promise.all([
            axios.get(`${API_URL}/api/services/positions`),
            axios.get(`${API_URL}/api/services/${apiServiceName}/media`)
        ]);
        setServicePositions(positionsRes.data[apiServiceName] || {});
        setMedia(mediaRes.data);
    } catch (error) {
        toast.error('Failed to load service data');
        setServicePositions({});
        setMedia([]);
    }
}, [apiServiceName, API_URL]);

useEffect(() => {
    fetchData();
}, [fetchData]);

const selectedMediaItem = media.find(m => m.position === selectedPosition);

const getPositionType = (position) => {
    if (!servicePositions || !position) return 'image';
    if (position === 'hero' || position === 'hero_video') return 'video';
    return servicePositions[position] || 'image';
};

const getPositionOptions = () => {
    if (!servicePositions) return [];
    const positions = [];
    Object.entries(servicePositions).forEach(([key, value]) => {
        if (key === 'images' && Array.isArray(value)) {
            value.forEach(pos => positions.push({ key: pos, type: 'image' }));
        } else {
            positions.push({ key, type: value });
        }
    });
    return positions;
};

const handleUpload = useCallback(async () => {
    if (!selectedPosition || !file) {
        toast.warn('Please select a position and file');
        return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append('media', file);
    
    try {
        const { data } = await axios.post(
            `${API_URL}/api/services/${apiServiceName}/media/${selectedPosition}`,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        setMedia(data);
        toast.success('Media updated successfully');
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
        toast.error('Failed to update media');
    } finally {
        setLoading(false);
    }
}, [file, selectedPosition, apiServiceName, API_URL]);

const handleDelete = useCallback(async (positionToDelete) => {
    const position = positionToDelete || selectedPosition;
    if (!position) {
        toast.warn('Please select a position');
        return;
    }

    if (!window.confirm(`Delete media for "${position}"?`)) return;
    
    try {
        const { data } = await axios.delete(`${API_URL}/api/services/${apiServiceName}/media/${position}`);
        setMedia(data);
        toast.success('Media deleted successfully');
        if (position === selectedPosition) setSelectedPosition('');
    } catch (err) {
        toast.error('Failed to delete media');
    }
}, [selectedPosition, apiServiceName, API_URL]);

return (
    <div className="min-h-screen w-full bg-[#0F172A] font-sans text-slate-200 p-6">
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="w-full rounded-xl border border-slate-700/50 bg-[#1C2135] p-6 md:p-8 shadow-2xl shadow-blue-500/10">
                <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-blue-400 capitalize">
                    <GalleryHorizontal />
                    Manage Gallery: <span className="text-white">{displayServiceName}</span>
                </h2>
                
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 pb-6">
                    <div className="space-y-4">
                        <label className="block text-sm font-semibold text-slate-300">Select Position</label>
                        <select 
                            value={selectedPosition} 
                            onChange={(e) => setSelectedPosition(e.target.value)}
                            className="w-full rounded-md border border-slate-700 bg-slate-900 p-2.5 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">-- Select Position --</option>
                            {getPositionOptions().map(({ key, type }) => (
                                <option key={key} value={key}>
                                    {key} ({type})
                                </option>
                            ))}
                        </select>
                        
                        <label className="block text-sm font-semibold text-slate-300">Upload File</label>
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            onChange={(e) => setFile(e.target.files[0])}
                            disabled={!selectedPosition}
                            accept={getPositionType(selectedPosition) === 'video' ? 'video/*' : 'image/*'}
                            className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-white transition hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    
                    <div className="flex flex-col justify-end space-y-4">
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={handleUpload}
                                disabled={!file || !selectedPosition || loading}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Upload size={18} />
                                {loading ? 'Uploading...' : 'Upload Media'}
                            </button>
                            <button 
                                onClick={() => handleDelete()}
                                disabled={!selectedPosition || !selectedMediaItem || loading}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600/80 py-3 font-bold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Trash2 size={18} />
                                Delete Selected
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <label className="block text-sm font-semibold text-slate-300">Current Preview</label>
                        <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900 p-2">
                            {selectedPosition ? (
                                <MediaPreview item={selectedMediaItem} apiUrl={API_URL} />
                            ) : (
                                <div className="text-slate-500">Select a position</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
                <h3 className="mb-4 text-xl font-bold text-blue-400 capitalize">
                    All Media for: <span className='text-white'>{displayServiceName}</span>
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {media.length > 0 ? media.map(item => (
                        <div key={item.id} className="group relative overflow-hidden rounded-lg border border-slate-700/50 bg-[#1C2135]">
                            <div className="absolute top-0 z-10 w-full bg-black/50 p-2 text-center text-xs font-semibold text-white backdrop-blur-sm">
                                {item.position}
                            </div>
                            <div className="h-56 w-full p-2 pt-10">
                                <MediaPreview item={item} apiUrl={API_URL} />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 transition-opacity group-hover:opacity-100">
                                <button 
                                    onClick={() => setSelectedPosition(item.position)}
                                    className="rounded-full bg-blue-600/80 p-3 mr-2 text-white transition hover:bg-blue-600 hover:scale-110"
                                >
                                    Select
                                </button>
                                <button 
                                    onClick={() => handleDelete(item.position)}
                                    className="rounded-full bg-red-600/80 p-3 text-white transition hover:bg-red-600 hover:scale-110"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed border-slate-700 bg-[#1C2135]">
                            <p className="text-slate-500">No media uploaded for this service</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <ToastContainer theme="dark" position="bottom-right" autoClose={3000} />
    </div>
);
};

export default GalleryAdminPanel;