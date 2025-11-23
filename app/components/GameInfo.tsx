'use client'

import { type Game } from '../utils/gamesData'

interface GameInfoProps {
  game: Game
}

export default function GameInfo({ game }: GameInfoProps) {
  return (
    <div className="game-info-sections">
      {/* About Section */}
      <section id="about" className="content-section">
        <h2>About {game.name}</h2>
        <p>{game.description}</p>
        
        <div className="features-grid">
          {game.features.map((feature, index) => (
            <div key={index} className="feature-item">
              <span className="feature-icon">✓</span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="game-tags">
          {game.tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
      </section>

      {/* Controls Section */}
      <section id="controls" className="content-section">
        <h2>How to Play - Game Controls</h2>
        
        <div className="feature-grid">
          {game.controls.map((control, index) => (
            <div key={index} className="feature-card">
              <h4>{control.title}</h4>
              <p>{control.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="content-section">
        <h2>Pro Tips & Strategies</h2>
        
        <div className="tips-list">
          {game.tips.map((tip, index) => (
            <div key={index} className="tip-item">
              <span className="tip-number">{index + 1}</span>
              <p>{tip}</p>
            </div>
          ))}
        </div>
        
        <div className="info-box">
          <h4>💡 Remember</h4>
          <p>
            Practice makes perfect! Don't get discouraged if you don't win immediately. 
            Each attempt teaches you the patterns and helps you improve. Good luck!
          </p>
        </div>
      </section>

      {/* Game Modes (if applicable) */}
      {game.id === 'bad-time-simulator' && (
        <section id="modes" className="content-section">
          <h2>Game Modes</h2>
          
          <div className="feature-grid">
            <div className="feature-card">
              <h4>Normal Mode</h4>
              <p>Complete Sans fight experience with all 24 attacks divided into two parts.</p>
            </div>
            <div className="feature-card">
              <h4>Practice Mode</h4>
              <p>Practice specific attack patterns without starting from the beginning.</p>
            </div>
            <div className="feature-card">
              <h4>Endless Mode</h4>
              <p>Challenge your limits and see how long you can survive!</p>
            </div>
            <div className="feature-card">
              <h4>Custom Attack Mode</h4>
              <p>Create your own attack combinations and patterns!</p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
