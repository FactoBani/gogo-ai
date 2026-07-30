"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, FileText, Image, Code, File, Music, X, Check, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  progress: number
  status: "uploading" | "complete" | "error"
  preview?: string
}

const ACCEPTED_TYPES = {
  "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"],
  "application/pdf": [".pdf"],
  "text/*": [".txt", ".md", ".json", ".yaml", ".xml", ".csv"],
  "application/json": [".json"],
  "text/javascript": [".js", ".ts", ".jsx", ".tsx"],
  "text/html": [".html", ".htm"],
  "text/css": [".css"],
  "text/x-python": [".py"],
  "text/x-java": [".java"],
  "text/x-rust": [".rs"],
  "text/x-c": [".c", ".cpp", ".h"],
  "audio/*": [".mp3", ".wav", ".ogg", ".m4a"],
}

const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return Image
  if (type.startsWith("audio/")) return Music
  if (type.startsWith("text/") || type.includes("javascript") || type.includes("json")) return Code
  if (type === "application/pdf") return FileText
  return File
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface FileUploadProps {
  onFilesChange?: (files: UploadedFile[]) => void
  maxFiles?: number
}

export function FileUpload({ onFilesChange, maxFiles = 5 }: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const simulateUpload = useCallback((file: UploadedFile) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setFiles((prev) =>
          prev.map((f) =>
            f.id === file.id ? { ...f, progress: 100, status: "complete" as const } : f
          )
        )
      } else {
        setFiles((prev) =>
          prev.map((f) => (f.id === file.id ? { ...f, progress: Math.min(progress, 99) } : f))
        )
      }
    }, 200)
  }, [])

  const addFile = useCallback(
    (file: File) => {
      if (files.length >= maxFiles) return
      if (file.size > MAX_FILE_SIZE) return

      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const newFile: UploadedFile = {
        id,
        name: file.name,
        size: file.size,
        type: file.type,
        progress: 0,
        status: "uploading",
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (e) => {
          newFile.preview = e.target?.result as string
          setFiles((prev) => [...prev, newFile])
          simulateUpload(newFile)
        }
        reader.readAsDataURL(file)
      } else {
        setFiles((prev) => [...prev, newFile])
        simulateUpload(newFile)
      }
    },
    [files.length, maxFiles, simulateUpload]
  )

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      const droppedFiles = Array.from(e.dataTransfer.files)
      droppedFiles.forEach(addFile)
    },
    [addFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files ?? [])
      selectedFiles.forEach(addFile)
      if (inputRef.current) inputRef.current.value = ""
    },
    [addFile]
  )

  const FileIcon = ({ type }: { type: string }) => {
    const Icon = getFileIcon(type)
    return <Icon className="w-4 h-4" />
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,.pdf,.txt,.md,.json,.js,.ts,.jsx,.tsx,.html,.css,.py,.java,.rs,.c,.cpp,.h,.mp3,.wav,.ogg"
        onChange={handleInputChange}
        className="hidden"
      />

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-2 space-y-1.5"
          >
            {files.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-xl",
                  "glass border-white/[0.06]",
                  file.status === "error" && "border-red-500/30"
                )}
              >
                {file.preview ? (
                  <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/[0.06] flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center flex-shrink-0 border border-white/[0.06]">
                    <FileIcon type={file.type} />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/80 truncate">{file.name}</span>
                    <span className="text-[10px] text-white/30 flex-shrink-0">{formatSize(file.size)}</span>
                  </div>
                  {file.status === "uploading" && (
                    <div className="mt-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-secondary"
                        initial={{ width: 0 }}
                        animate={{ width: `${file.progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  )}
                  {file.status === "complete" && (
                    <span className="text-[10px] text-highlight/70 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Uploaded
                    </span>
                  )}
                  {file.status === "error" && (
                    <span className="text-[10px] text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Upload failed
                    </span>
                  )}
                </div>

                <button
                  onClick={() => removeFile(file.id)}
                  className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors flex-shrink-0"
                >
                  <X className="w-3.5 h-3.5 text-white/40 hover:text-white/80" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "w-full px-3 py-2.5 rounded-xl text-xs transition-all duration-200",
          "glass glass-hover",
          "flex items-center justify-center gap-2",
          "text-white/40 hover:text-white/70",
          isDragOver && "border-accent/50 bg-accent/[0.03] shadow-[0_0_20px_rgba(0,229,255,0.1)]"
        )}
      >
        <Upload className="w-3.5 h-3.5" />
        <span>Drop files or click to upload (max 50MB)</span>
      </button>
    </div>
  )
}
