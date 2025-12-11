import { useDraggable } from '@dnd-kit/core'
import { Block } from '@play-go/shared'
import { Card, Typography, Image } from 'antd'
import './Block.css'

const { Text } = Typography

interface BlockComponentProps {
  block: Block
  isDragging?: boolean
}

const BlockComponent = ({ block, isDragging = false }: BlockComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({
    id: block.id,
  })

  const style = {
    transform: transform 
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)` 
      : undefined,
    position: 'absolute' as const,
    left: block.position.x,
    top: block.position.y,
    width: block.size.width,
    minWidth: 200,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
    zIndex: isDragging ? 1000 : 1,
  }

  const renderContent = () => {
    if (block.type === 'text') {
      return (
        <Text 
          style={{ 
            fontSize: block.fontSize || 16,
            color: block.color || '#000'
          }}
        >
          {block.content}
        </Text>
      )
    }

    if (block.type === 'image') {
      return (
        <Image
          src={block.imageUrl}
          alt={block.alt || 'Generated image'}
          style={{ maxWidth: '100%', height: 'auto' }}
          placeholder={
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <Text type="secondary">加载中...</Text>
            </div>
          }
        />
      )
    }

    return null
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`block-component ${isDragging ? 'dragging' : ''}`}
      size="small"
      hoverable
      {...attributes}
      {...listeners}
    >
      {renderContent()}
    </Card>
  )
}

export default BlockComponent
