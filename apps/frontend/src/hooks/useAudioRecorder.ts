import { useState, useRef, useCallback } from 'react'

interface UseAudioRecorderResult {
  isRecording: boolean
  startRecording: () => Promise<void>
  stopRecording: () => Promise<Blob | null>
  isSupported: boolean
}

export const useAudioRecorder = (): UseAudioRecorderResult => {
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const isSupported = Boolean(
    navigator.mediaDevices && 
    navigator.mediaDevices.getUserMedia
  )

  const startRecording = useCallback(async () => {
    if (!isSupported || isRecording) return

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        }
      })

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      })

      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.start(100) // 收集100ms的数据块
      mediaRecorderRef.current = mediaRecorder
      setIsRecording(true)
    } catch (error) {
      console.error('Failed to start recording:', error)
      throw error
    }
  }, [isSupported, isRecording])

  const stopRecording = useCallback((): Promise<Blob | null> => {
    return new Promise((resolve) => {
      const mediaRecorder = mediaRecorderRef.current

      if (!mediaRecorder || !isRecording) {
        resolve(null)
        return
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        
        // 停止所有音轨
        mediaRecorder.stream.getTracks().forEach(track => track.stop())
        
        setIsRecording(false)
        mediaRecorderRef.current = null
        chunksRef.current = []
        
        resolve(blob)
      }

      mediaRecorder.stop()
    })
  }, [isRecording])

  return {
    isRecording,
    startRecording,
    stopRecording,
    isSupported
  }
}
