import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementBy5 } from './redux/slices/counterSlice'
import Navbar from './components/Navbar'
import './App.css'

const App = () => {
  const dispatch = useDispatch()
  const num = useSelector((state) => state.counter.value)

  return (
    <div className="app-wrapper">
      <div className="counter-card">
        <span className="counter-label">Redux Counter</span>
        <div className="counter-value">{num}</div>
        <div className="divider" />
        <div className="btn-group">
          <button className="btn btn-success" onClick={() => dispatch(increment())}>
            ＋ Increment
          </button>
          <button className="btn btn-danger" onClick={() => dispatch(decrement())}>
            − Decrement
          </button>
          <button className="btn btn-primary" onClick={() => dispatch(incrementBy5())}>
            ＋5 Boost
          </button>
        </div>
      </div>

      <Navbar />

      <p className="app-footer">Built with <span>Redux Toolkit</span> + React</p>
    </div>
  )
}

export default App