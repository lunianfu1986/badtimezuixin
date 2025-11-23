'use client'

import { type Game } from '../utils/gamesData'

interface GameContainerProps {
  game: Game
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  isFullscreen: boolean
  toggleFullscreen: () => void
  reloadGame: () => void
  error: string | null
}

export default function GameContainer({
  game,
  isLoading,
  setIsLoading,
  isFullscreen,
  toggleFullscreen,
  reloadGame,
  error
}: GameContainerProps) {
  return (
    <section id="game" className="game-wrapper">
      <div className="game-header">
        <div className="game-title-group">
          <h1>💀 {game.name}</h1>
          <span className={`difficulty-badge-large ${game.difficulty.toLowerCase()}`}>
            {game.difficulty}
          </span>
        </div>
        
        <div className="game-controls">
          <button 
            className="control-btn"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
          >
            ⛶ {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
          <button 
            className="control-btn reload-btn"
            onClick={reloadGame}
            aria-label="Reload game"
          >
            🔄 Reload
          </button>
        </div>
      </div>

      <div 
        id="game-container"
        className={isFullscreen ? 'game-container fullscreen' : 'game-container'}
        role="region"
        aria-label="Game area"
      >
        {isLoading && !error && (
          <div className="loading" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>
              <span>LOADING {game.name.toUpperCase()}</span>
            </p>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            <h3>⚠️ Loading Error</h3>
            <p>{error}</p>
            <button onClick={reloadGame} className="control-btn">
              Try Again
            </button>
          </div>
        )}

        <iframe 
          id="gameFrame" 
          key={game.id}
          className="game-frame" 
          src={game.url} 
          title={`${game.name} - Play Online`}
          allow="fullscreen" 
          onLoad={() => setIsLoading(false)}
          loading="eager"
        />

        {isFullscreen && (
          <button 
            className="exit-fullscreen-btn" 
            onClick={toggleFullscreen}
            aria-label="Exit fullscreen mode"
          >
            ✕ Exit Fullscreen
          </button>
        )}
      </div>

      <div className="game-quick-info">
        <p>
          <strong>Quick Start:</strong> {game.controls[0].description}
        </p>
      </div>
    </section>
  )
}
