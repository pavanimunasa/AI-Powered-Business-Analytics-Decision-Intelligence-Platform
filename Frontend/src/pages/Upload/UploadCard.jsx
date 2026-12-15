import { useState } from 'react';
import { BsCloudUpload } from 'react-icons/bs';
import Button from '../../components/common/Button/Button';
import './UploadCard.css';

function UploadCard({
  onChooseFile,
  onCancel,
  onUpload,
  hasFile = false,
  isUploading = false
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (onChooseFile) {
      onChooseFile();
    }
  };

  return (
    <section
      className={`upload-dropzone ${isDragging ? 'upload-dropzone-active' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label="Dataset upload dropzone"
    >
      <div className="upload-dropzone-icon" aria-hidden="true">
        <BsCloudUpload />
      </div>

      <h2 className="upload-dropzone-title">Drag &amp; Drop Your Dataset</h2>
      <p className="upload-dropzone-subtitle">
        or click below to browse your files
      </p>

      <div className="upload-dropzone-meta">
        <div className="upload-format-badges" aria-label="Supported formats">
          <span className="upload-format-badge">CSV</span>
          <span className="upload-format-badge">XLS</span>
          <span className="upload-format-badge">XLSX</span>
        </div>
        <span className="upload-size-limit">Maximum File Size: 50 MB</span>
      </div>

      <div className="upload-dropzone-actions">
        <Button
          text="Choose File"
          variant="primary"
          onClick={onChooseFile}
          disabled={isUploading}
        />
        <Button
          text="Cancel"
          variant="outline"
          onClick={onCancel}
          disabled={!hasFile && !isUploading}
        />
        <Button
          text="Upload"
          variant="secondary"
          onClick={onUpload}
          disabled={!hasFile || isUploading}
        />
      </div>
    </section>
  );
}

export default UploadCard;
