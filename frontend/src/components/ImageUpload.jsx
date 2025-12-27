import React, { useState } from 'react'

const ImageUpload = ({ onAnalyze, onReset, isLoading }) => {
    const [preview, setPreview] = useState(null)
    const [selectedFile, setSelectedFile] = useState(null)

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = () => {
        if (selectedFile) {
            onAnalyze(selectedFile)
        }
    }

    const handleClear = () => {
        setPreview(null)
        setSelectedFile(null)
        onReset?.()
    }

    return (
        <div className="upload-container">
            <div className="upload-header">
                <div>
                    <p className="eyebrow">Step 1</p>
                    <h2>Upload a skin photo</h2>
                    <p className="helper-text">Use good lighting, focus on the affected area, avoid glare.</p>
                </div>
                <button className="ghost-button" onClick={handleClear} disabled={isLoading}>
                    Reset
                </button>
            </div>

            <div className="upload-box">
                {preview ? (
                    <img src={preview} alt="Preview" className="image-preview" />
                ) : (
                    <div className="placeholder">
                        <span className="placeholder-icon">🩺</span>
                        <p>Drop an image here or choose a file</p>
                    </div>
                )}
                <input
                    type="file"
                    id="file-upload"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
                <label htmlFor="file-upload" className="upload-btn">
                    Choose Image
                </label>
            </div>

            <button className="primary-btn" onClick={handleSubmit} disabled={!selectedFile || isLoading}>
                {isLoading ? 'Analyzing…' : 'Analyze Skin'}
            </button>
        </div>
    )
}

export default ImageUpload
