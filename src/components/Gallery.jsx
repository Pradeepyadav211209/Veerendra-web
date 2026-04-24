import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Maximize2, Trash2, PlayCircle } from 'lucide-react';
import './Gallery.css';

// Initial images
import img1 from '../assets/images/hero.png';
import img2 from '../assets/images/wedding.png';
import img3 from '../assets/images/portrait.png';

const Gallery = ({ isAdmin }) => {
  const [media, setMedia] = useState([
    { id: 1, url: img1, type: 'image', category: 'Architecture' },
    { id: 2, url: img2, type: 'image', category: 'Wedding' },
    { id: 3, url: img3, type: 'image', category: 'Portrait' },
    { id: 4, url: img2, type: 'image', category: 'Editorial' },
    { id: 5, url: img3, type: 'image', category: 'Lifestyle' },
    { id: 6, url: img1, type: 'image', category: 'Cinematic' },
  ]);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const fileInputRef = useRef(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const type = file.type.startsWith('video/') ? 'video' : 'image';
      const reader = new FileReader();
      reader.onload = (event) => {
        const newItem = {
          id: Date.now(),
          url: event.target.result,
          type: type,
          category: type === 'video' ? 'Short Film' : 'New Capture'
        };
        setMedia(prev => [newItem, ...prev]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    setMedia(current => current.filter(item => item.id !== id));
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery-header">
          <div>
            <span className="sub-heading">VISUAL ARCHIVE</span>
            <h2 className="serif">The Gallery</h2>
          </div>
          {isAdmin && (
            <button 
              className="upload-btn"
              onClick={() => fileInputRef.current.click()}
            >
              <Upload size={18} />
              UPLOAD MEDIA
            </button>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleUpload} 
            accept="image/*,video/*" 
            style={{ display: 'none' }} 
          />
        </div>

        <div className="gallery-grid">
          <AnimatePresence mode='popLayout'>
            {media.map((item) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="gallery-item"
                onClick={() => setSelectedItem(item)}
              >
                {item.type === 'video' ? (
                  <div className="video-container">
                    <video src={item.url} muted loop onMouseOver={e => e.target.play()} onMouseOut={e => {e.target.pause(); e.target.currentTime = 0;}} />
                    <PlayCircle className="play-icon" size={40} />
                  </div>
                ) : (
                  <img src={item.url} alt={item.category} />
                )}
                
                <div className="gallery-overlay">
                  <div className="overlay-top">
                    <span className="category-label">{item.category}</span>
                    {isAdmin && (
                      <div className="delete-btn" onClick={(e) => handleDelete(item.id, e)}>
                        <Trash2 size={18} />
                      </div>
                    )}
                  </div>
                  <Maximize2 size={24} className="zoom-icon" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setSelectedItem(null)}
          >
            <button className="close-lightbox" onClick={() => setSelectedItem(null)}>
              <X size={32} />
            </button>
            {selectedItem.type === 'video' ? (
              <video src={selectedItem.url} controls autoPlay className="lightbox-video" onClick={e => e.stopPropagation()} />
            ) : (
              <motion.img 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                src={selectedItem.url} 
                alt="Full size" 
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
