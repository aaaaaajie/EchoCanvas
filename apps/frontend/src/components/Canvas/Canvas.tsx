import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core'
import { useState } from 'react'
import { useCanvasStore } from '../../stores/canvasStore'
import BlockComponent from '../Block/Block'
import { Block } from '@play-go/shared'
import './Canvas.css'

const Canvas = () => {
  const { blocks, updateBlock } = useCanvasStore()
  const [activeBlock, setActiveBlock] = useState<Block | null>(null)

  const handleDragStart = (event: DragStartEvent) => {
    const block = blocks.find(b => b.id === event.active.id)
    setActiveBlock(block || null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event
    
    if (delta.x !== 0 || delta.y !== 0) {
      const block = blocks.find(b => b.id === active.id)
      if (block) {
        updateBlock(block.id, {
          position: {
            x: block.position.x + delta.x,
            y: block.position.y + delta.y
          }
        })
      }
    }
    
    setActiveBlock(null)
  }

  return (
    <div className="canvas">
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        {blocks.map((block) => (
          <BlockComponent key={block.id} block={block} />
        ))}
        
        <DragOverlay>
          {activeBlock && <BlockComponent block={activeBlock} isDragging />}
        </DragOverlay>
      </DndContext>
    </div>
  )
}

export default Canvas
