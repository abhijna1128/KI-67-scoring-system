import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, FileImage, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }
      
      // Validate file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        toast.error('File size must be less than 50MB');
        return;
      }
      
      onImageUpload(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.tiff', '.tif']
    },
    multiple: false,
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all
        ${isDragActive && !isDragReject ? 'border-primary bg-primary/5' : ''}
        ${isDragReject ? 'border-destructive bg-destructive/5' : ''}
        ${!isDragActive ? 'border-muted-foreground/25 hover:border-primary/50' : ''}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="space-y-3">
        {isDragActive ? (
          <>
            <Upload className="h-8 w-8 text-primary mx-auto" />
            <div>
              <p className="text-sm font-medium text-primary">
                {isDragReject ? 'Invalid file type' : 'Drop the image here'}
              </p>
            </div>
          </>
        ) : (
          <>
            <FileImage className="h-8 w-8 text-muted-foreground mx-auto" />
            <div>
              <p className="text-sm font-medium">
                Drag & drop histopathology image here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or click to select file
              </p>
            </div>
            <Button variant="outline" size="sm">
              Browse Files
            </Button>
          </>
        )}
      </div>
      
      <div className="text-xs text-muted-foreground mt-3">
        Supported formats: JPEG, PNG, TIFF (max 50MB)
      </div>
    </div>
  );
};

export default ImageUpload;