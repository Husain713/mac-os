import './App.css'
import Nav from './components/Nav'
import Notes from './components/Notes'
import Taskbar from './components/Taskbar'
import MacWindow from './components/Window/MacWindow'
function App() {
 
  return (
    <main>
        <Nav />

        <MacWindow title="test window">
          <h2>Test</h2>
        </MacWindow>
        <Notes />
        

        <Taskbar />
    </main>
  )
}

export default App
