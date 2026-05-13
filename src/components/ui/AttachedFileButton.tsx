import React, { useRef } from 'react';
import FileChip from './FileChip';

export interface AttachedFileButtonProps {
  className?: string;
  label?: string;
  required?: boolean;
  buttonText?: string;
  description?: string;
  status?: 'Enable' | 'Disable' | 'Error';
  showButton?: boolean;
  files?: Array<{id: string; name: string; iconUrl: string; file?: File}>;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  onFilesChange?: (files: Array<{id: string; name: string; iconUrl: string; file: File}>) => void;
  onRemoveFile?: (id: string) => void;
}

export default function AttachedFileButton({
  className,
  label,
  required = false,
  buttonText,
  description,
  status = 'Enable',
  showButton = true,
  files = [],
  accept,
  multiple = true,
  maxFiles,
  onFilesChange,
  onRemoveFile,
}: AttachedFileButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEnable = status === 'Enable';
  const isDisable = status === 'Disable';
  const isError = status === 'Error';

  const handleButtonClick = () => {
    if (isEnable && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    // Check maxFiles limit
    if (maxFiles && files.length + selectedFiles.length > maxFiles) {
      console.warn(`Cannot add more than ${maxFiles} files`);
      return;
    }

    const newFiles = selectedFiles.map(file => ({
      id: crypto.randomUUID(),
      name: file.name,
      iconUrl: '[file-icon]',
      file,
    }));

    const updatedFiles = [...files, ...newFiles];
    onFilesChange?.(updatedFiles);

    // Reset input so same file can be selected again if removed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (id: string) => {
    onRemoveFile?.(id);
  };

  const getButtonClasses = () => {
    return 'content-stretch flex items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px]';
  };

  return (
    <div
      className={className || 'content-stretch flex flex-col gap-[4px] items-start'}
      style={{ fontFamily: 'var(--font-family-base)' }}
    >
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={handleFileSelect}
        disabled={isDisable}
      />

      {/* Label Section (optional) */}
      {label && (
        <div
          className="content-stretch flex items-center justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap"
          style={{
            fontSize: 'var(--font-size-body)',
            fontFamily: 'var(--font-family-base)',
          }}
          data-name="Label"
        >
          <div className="flex flex-col justify-center relative shrink-0" style={{ color: 'var(--color-text-primary)' }}>
            <p style={{ lineHeight: 'var(--line-height-default)' }}>{label}</p>
          </div>
          {required && (
            <div className="flex flex-col justify-center relative shrink-0" style={{ color: 'var(--color-error)' }}>
              <p style={{ lineHeight: 'var(--line-height-default)' }}>*</p>
            </div>
          )}
        </div>
      )}

      {/* Button Section (conditional based on showButton) */}
      {showButton && (
        <div
          className={`${getButtonClasses()} ${isEnable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
          onClick={handleButtonClick}
          style={{
            backgroundColor: isDisable
              ? 'var(--color-bg-disabled)'
              : 'var(--color-bg-white-opaque)',
            border: isError
              ? 'var(--border-width-thin) solid var(--color-error)'
              : 'var(--border-width-thin) solid var(--color-bg-disabled)',
          }}
          data-name="Button"
        >
          {/* Icon */}
          <div className="relative shrink-0 size-[16px]" data-name="Icon Left">
            {isDisable ? '[upload-icon-disabled]' : '[upload-icon-enabled]'}
          </div>
          {/* Button Text */}
          <div className="content-stretch flex items-center px-[8px] relative shrink-0" data-name="Text Padding">
            <p
              className=""
              style={{
                color: isDisable ? 'var(--color-text-disabled)' : 'var(--color-text-primary)',
                fontSize: 'var(--font-size-body)',
                lineHeight: 'var(--line-height-default)',
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--font-weight-bold)',
              }}
            >
              {buttonText}
            </p>
          </div>
        </div>
      )}

      {/* Description (optional) */}
      {description && (
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Textfield">
          <div className="content-stretch flex gap-[4px] items-start min-h-[18px] pt-px relative shrink-0 w-full" data-name="Description">
            <p
              className="flex-[1_0_0] not-italic relative"
              style={{
                color: 'var(--color-text-primary)',
                fontSize: 'var(--font-size-small)',
                lineHeight: 'var(--line-height-default)',
                fontFamily: 'var(--font-family-base)',
              }}
            >
              {description}
            </p>
          </div>
        </div>
      )}

      {/* Files Section */}
      {files.length > 0 && (
        <div
          className="content-start flex flex-wrap gap-[8px_4px] items-start overflow-clip pr-[8px] py-[6px] relative rounded-[4px] shrink-0 w-full"
          style={{
            backgroundColor: 'var(--color-bg-gray-light)',
          }}
          data-name="Box"
        >
          {files.map(file => (
            <FileChip
              key={file.id}
              fileName={file.name}
              iconUrl={file.iconUrl}
              showRemove={!isDisable}
              onRemove={() => handleRemoveFile(file.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
