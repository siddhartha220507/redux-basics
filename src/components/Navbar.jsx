import { useDispatch, useSelector } from 'react-redux'
import { changeThemeToDark, changeThemeToLight } from '../redux/slices/themeSlice'

const Navbar = () => {
  const dispatch = useDispatch()
  const theme = useSelector((state) => state.theme.value)

  return (
    <div className="theme-card">
      <span className="theme-label">Active Theme</span>
      <div className="theme-badge">
        <span className="theme-dot" />
        {theme}
      </div>
      <div className="btn-group">
        <button
          className="btn btn-primary"
          onClick={() => dispatch(changeThemeToLight())}
        >
          ☀ Light
        </button>
        <button
          className="btn btn-danger"
          onClick={() => dispatch(changeThemeToDark())}
        >
          ☽ Dark
        </button>
      </div>
    </div>
  )
}

export default Navbar