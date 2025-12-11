import { Button, message, Spin } from 'antd'
import { AudioOutlined, LoadingOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { useAudioRecorder } from '../../hooks/useAudioRecorder'
import { useCanvasStore } from '../../stores/canvasStore'
import { uploadAudio, generateImage, shouldGenerateImage, extractImagePrompt } from '../../services/api'
import { TextBlock, ImageBlock } from '@play-go/shared'
import './VoiceButton.css'

const VoiceButton = () => {
  const [isPressed, setIsPressed] = useState(false)
  const { isRecording, startRecording, stopRecording, isSupported } = useAudioRecorder()
  const { addBlock, blocks, isProcessing, setIsProcessing } = useCanvasStore()

  const generateBlockId = () => `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

  const calculateNextPosition = () => {
    const spacing = 20
    const blockHeight = 100 // 估算的块高度
    const yPosition = blocks.length * (blockHeight + spacing) + spacing
    
    return {
      x: spacing,
      y: yPosition
    }
  }

  const handleMouseDown = async () => {
    if (!isSupported) {
      message.error('您的浏览器不支持录音功能')
      return
    }

    if (isProcessing) return

    setIsPressed(true)
    try {
      await startRecording()
    } catch (error) {
      console.error('Failed to start recording:', error)
      message.error('启动录音失败，请检查麦克风权限')
      setIsPressed(false)
    }
  }

  const handleMouseUp = async () => {
    if (!isRecording) return

    setIsPressed(false)
    setIsProcessing(true)

    try {
      const audioBlob = await stopRecording()
      if (!audioBlob) {
        message.error('录音失败')
        return
      }

      // 上传音频并获取文本
      const asrResult = await uploadAudio(audioBlob)
      const text = asrResult.text.trim()

      if (!text) {
        message.warning('未识别到有效文字')
        return
      }

      // 创建文本块
      const position = calculateNextPosition()
      const textBlock: TextBlock = {
        id: generateBlockId(),
        type: 'text',
        content: text,
        position,
        size: { width: 300, height: 'auto' as any },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      addBlock(textBlock)
      message.success(`识别文字: ${text.slice(0, 20)}${text.length > 20 ? '...' : ''}`)

      // 检查是否需要生成图像
      if (shouldGenerateImage(text)) {
        const imagePrompt = extractImagePrompt(text)
        
        try {
          const imageResult = await generateImage(imagePrompt)
          
          const imagePosition = calculateNextPosition()
          const imageBlock: ImageBlock = {
            id: generateBlockId(),
            type: 'image',
            imageUrl: imageResult.imageUrl,
            prompt: imagePrompt,
            position: imagePosition,
            size: { width: 300, height: 200 },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }

          addBlock(imageBlock)
          message.success('图片生成完成')
        } catch (error) {
          console.error('Failed to generate image:', error)
          message.error('图片生成失败')
        }
      }
    } catch (error) {
      console.error('Failed to process audio:', error)
      message.error('语音处理失败')
    } finally {
      setIsProcessing(false)
    }
  }

  const buttonIcon = isProcessing 
    ? <Spin indicator={<LoadingOutlined spin />} />
    : <AudioOutlined />

  const buttonText = isProcessing 
    ? '处理中...' 
    : isRecording 
    ? '松开结束'
    : '按住说话'

  return (
    <Button
      type="primary"
      size="large"
      shape="round"
      icon={buttonIcon}
      className={`voice-button ${isPressed ? 'pressed' : ''} ${isRecording ? 'recording' : ''}`}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp} // 防止鼠标移出时卡住
      disabled={!isSupported || isProcessing}
    >
      {buttonText}
    </Button>
  )
}

export default VoiceButton
