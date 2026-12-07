import { Link } from 'react-router-dom'
import '../../styles/home.css'

function HomePage() {
  return (
    <div className="outer-frame home-frame">
      <div className="panel">
        <div className="orchestrion-banner">
          <span className="orchestrion-text">Orchestrion</span>
        </div>

        <div className="header">
          <div className="header-title-box">
            <h1>管弦乐琴乐谱集</h1>
          </div>
        </div>

        {/* 简介 */}
        <div className="home-intro">
          <p className="home-slogan">收藏每一段旋律</p>
        </div>

        {/* 入口 */}
        <div className="home-actions">
          <Link className="home-entry-btn" to="/scores">
            进入乐谱记录
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomePage
