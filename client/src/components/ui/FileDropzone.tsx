import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
  forwardRef,
  useRef,
} from "react";
import { useDropzone, type Accept, type FileRejection } from "react-dropzone";
import { BaseButton } from "@components/ui/BaseButton";
import { UploadIcon } from "@components/icons/UploadIcon";
import IconCustom from "@components/ui/IconCustom";

export const FILE_TYPES = {
  PDF: "application/pdf",
  DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  DOC: "application/msword",
  PNG: "image/png",
  JPEG: "image/jpeg",
  JPG: "image/jpg",
} as const;

export const getReadableFileTypes = (accept?: Accept): string => {
  if (!accept || Object.keys(accept).length === 0) return "";

  const typeMap: Record<string, string> = {
    [FILE_TYPES.PDF]: "PDF",
    [FILE_TYPES.DOCX]: "DOCX",
    [FILE_TYPES.DOC]: "DOC",
    [FILE_TYPES.PNG]: "PNG",
    [FILE_TYPES.JPEG]: "JPEG",
    [FILE_TYPES.JPG]: "JPG",
    "image/*": "Images",
  };

  return Object.keys(accept)
    .map((mime) => typeMap[mime] || mime)
    .join(", ");
};

type PreviewItem = {
  id: string;
  url: string;
  name: string;
  type: string;
  file?: File;
  isInitial?: boolean;
};

type InitialFile = { url: string; name?: string; type?: string };

export type FileDropzoneHandle = {
  validate: () => boolean;
  getFiles: () => File[];
  clear: () => void;
};

export type FileDropzoneProps = {
  label?: string;
  className?: string;
  multiple?: boolean;
  required?: boolean;
  accept?: Accept;
  maxSizeMB?: number;
  maxFiles?: number;
  initialFiles?: InitialFile[];
  initialFileUrl?: string | null;
  initialFileName?: string;
  onChange?: (value: File[] | File | null) => void;
  onInitialFileRemoved?: (index: number) => void;
};

const uid = () =>
  globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);

const isImage = (mime: string) => mime.startsWith("image/");
const toBytesFromMB = (mb?: number) =>
  mb ? Math.floor(mb * 1024 * 1024) : undefined;

function matchesAccept(file: File, accept?: Accept) {
  if (!accept || Object.keys(accept).length === 0) return true;
  const mime = file.type;
  const [major] = mime.split("/");
  for (const key of Object.keys(accept)) {
    if (key === mime) return true;
    if (key.endsWith("/*") && key.split("/")[0] === major) return true;
  }
  return false;
}

function getRejectionMessages(rejections: FileRejection[]): string[] {
  const messages = new Set<string>();
  for (const rejection of rejections) {
    for (const error of rejection.errors) {
      messages.add(error.message);
    }
  }
  return Array.from(messages);
}

export const FileDropzone = forwardRef<FileDropzoneHandle, FileDropzoneProps>(
  (
    {
      label,
      className,
      multiple = false,
      required = false,
      accept,
      maxSizeMB = 10,
      maxFiles,
      initialFiles,
      initialFileUrl,
      initialFileName = "File",
      onChange,
      onInitialFileRemoved,
    },
    ref,
  ) => {
    const [initialPreviewItems] = useState(() => {
      const normalized: InitialFile[] =
        initialFiles && initialFiles.length
          ? initialFiles
          : initialFileUrl
            ? [{ url: initialFileUrl, name: initialFileName }]
            : [];

      return normalized.map(
        (it): PreviewItem => ({
          id: uid(),
          url: it.url,
          name: it.name || "File",
          type: it.type || "application/octet-stream",
          isInitial: true,
        }),
      );
    });

    const [previewItems, setPreviewItems] =
      useState<PreviewItem[]>(initialPreviewItems);
    const [error, setError] = useState<string | null>(null);
    const isMounted = useRef(false);

    const maxBytes =
      useMemo(() => toBytesFromMB(maxSizeMB), [maxSizeMB]) ?? Infinity;
    const localFiles = useMemo(
      () => previewItems.filter((i) => !!i.file).map((i) => i.file!),
      [previewItems],
    );
    const hasInitialFiles = useMemo(
      () => previewItems.some((i) => i.isInitial),
      [previewItems],
    );

    const validateLocalFiles = useCallback(
      (files: File[]): string | null => {
        for (const file of files) {
          if (file.size > maxBytes) {
            return `File "${file.name}" exceeds ${maxSizeMB} MB`;
          }
          if (!matchesAccept(file, accept)) {
            return `Invalid file type for "${file.name}"`;
          }
        }
        return null;
      },
      [maxBytes, maxSizeMB, accept],
    );

    const runValidation = useCallback(
      (files = localFiles) => {
        const message = validateLocalFiles(files);
        if (message) {
          setError(message);
          return false;
        }

        if (required && files.length === 0 && !hasInitialFiles) {
          setError("The field is required");
          return false;
        }

        setError(null);
        return true;
      },
      [localFiles, hasInitialFiles, required, validateLocalFiles],
    );

    useImperativeHandle(
      ref,
      () => ({
        validate: runValidation,
        getFiles: () => localFiles,
        clear: () => {
          previewItems.forEach((i) => i.file && URL.revokeObjectURL(i.url));
          setPreviewItems([]);
          setError(null);
        },
      }),
      [previewItems, localFiles, runValidation],
    );

    useEffect(() => {
      if (isMounted.current) {
        runValidation();
      } else {
        isMounted.current = true;
      }
    }, [previewItems, runValidation]);

    useEffect(() => {
      const filesToEmit = multiple ? localFiles : (localFiles[0] ?? null);
      onChange?.(filesToEmit);
    }, [localFiles, multiple, onChange]);

    useEffect(() => {
      return () => {
        previewItems.forEach((i) => i.file && URL.revokeObjectURL(i.url));
      };
    }, []);

    const onDrop = useCallback(
      (accepted: File[], rejections: FileRejection[]) => {
        if (rejections.length > 0) {
          const messages = getRejectionMessages(rejections);
          setError(messages.join("; "));
        }

        if (accepted.length === 0) return;

        const newItems: PreviewItem[] = accepted.map((file) => ({
          id: uid(),
          file,
          url: URL.createObjectURL(file),
          name: file.name,
          type: file.type || "application/octet-stream",
        }));

        setPreviewItems((current) => {
          if (multiple) {
            const merged = [...current, ...newItems];
            if (maxFiles && merged.length > maxFiles) {
              const toRemoveCount = merged.length - maxFiles;
              const removed = merged.splice(0, toRemoveCount);
              removed.forEach((i) => i.file && URL.revokeObjectURL(i.url));
            }
            return merged;
          }
          current.forEach((i) => i.file && URL.revokeObjectURL(i.url));
          return newItems;
        });
      },
      [multiple, maxFiles],
    );

    const removeItem = useCallback(
      (id: string) => {
        const itemToRemove = previewItems.find((i) => i.id === id);
        if (!itemToRemove) return;

        if (itemToRemove.file) {
          URL.revokeObjectURL(itemToRemove.url);
        }

        if (itemToRemove.isInitial) {
          const initialIndex = initialPreviewItems.findIndex(
            (i) => i.id === itemToRemove.id,
          );
          if (initialIndex !== -1) {
            onInitialFileRemoved?.(initialIndex);
          }
        }

        setPreviewItems((current) => current.filter((i) => i.id !== id));
      },
      [previewItems, initialPreviewItems, onInitialFileRemoved],
    );

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
      multiple,
      accept,
      maxSize: maxBytes,
      maxFiles: multiple ? maxFiles : undefined,
      onDrop,
      noKeyboard: true,
    });

    return (
      <div className={className}>
        <div
          {...getRootProps({
            className:
              "border-2 border-dashed rounded-xl p-5 cursor-pointer transition " +
              (isDragActive
                ? "border-primary-400 bg-primary-500/10"
                : "border-gray-200 hover:border-gray-400"),
          })}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center justify-center text-center">
            <IconCustom icon={UploadIcon} className="text-gray-500 mb-2" />
            <div className="text-sm text-gray-700">
              {label ? (
                label
              ) : (
                <>
                  <span className="text-primary-400">Drag and drop</span> file
                  here
                </>
              )}
            </div>
            <div className="text-sm text-gray-500">or</div>
            <BaseButton
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
              className="mt-3 inline-flex items-center rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
            >
              Browse
            </BaseButton>
            <div className="mt-2 text-xs text-gray-500">
              {getReadableFileTypes(accept)}
              {maxSizeMB ? ` (max. ${maxSizeMB}MB)` : ""}
            </div>
          </div>
        </div>

        {previewItems.length > 0 && (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {previewItems.map((it) => (
              <div key={it.id} className="relative border rounded-lg p-2">
                {isImage(it.type) ? (
                  <img
                    src={it.url}
                    alt={it.name}
                    className="w-full h-28 object-cover rounded-md"
                  />
                ) : (
                  <div className="h-28 flex items-center justify-center bg-gray-50 rounded-md text-xs text-gray-600 px-2 text-center">
                    📄 {it.name}
                  </div>
                )}
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className="truncate text-xs text-gray-700"
                    title={it.name}
                  >
                    {it.isInitial ? `${it.name} (from server)` : it.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={it.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs underline"
                    >
                      Open
                    </a>
                    <button
                      type="button"
                      onClick={() => removeItem(it.id)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
      </div>
    );
  },
);

FileDropzone.displayName = "FileDropzone";
