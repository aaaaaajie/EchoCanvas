import { Layout } from 'antd'
import Canvas from './components/Canvas/Canvas'
import VoiceButton from './components/VoiceButton/VoiceButton'
import './App.css'

const { Content } = Layout

function App() {
  return (
    <Layout className="app">
      <Content className="app-content">
        <Canvas />
        <div className="voice-button-container">
          <VoiceButton />
        </div>
      </Content>
    </Layout>
  )
}

export default App
