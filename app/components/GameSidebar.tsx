'use client'

import { type Game } from '../utils/gamesData'

interface GameSidebarProps {
  games: Game[]
  currentGame: Game
  onGameSelect: (game: Game) => void
  position?: 'left' | 'right'
}

export default function GameSidebar({ 
  games, 
  currentGame, 
  onGameSelect,
  position = 'left'
}: GameSidebarProps) {
  // 如果是右侧，只显示前4个（推荐游戏）
  const displayGames = position === 'right' ? games.slice(0, 4) : games

  return (
    <aside className={`game-sidebar ${position}`}>
      <h3 className="sidebar-title">
        {position === 'left' ? '🎮 All Games' : '✨ More Games'}
      </h3>
      
      <div className="games-list">
        {displayGames.map((game) => (
          <button
            key={game.id}
            className={`game-card ${currentGame.id === game.id ? 'active' : ''}`}
            onClick={() => onGameSelect(game)}
            aria-label={`Play ${game.name}`}
          >
            <div className="game-thumbnail">
              <img 
                src={game.thumbnail} 
                alt={game.name}
                loading="lazy"
              />
              <div className="game-overlay">
                <span className="play-icon">▶</span>
              </div>
            </div>
            
            <div className="game-info-mini">
              <h4 className="game-name">{game.name}</h4>
              <div className="game-meta">
                <span className={`difficulty-badge ${game.difficulty.toLowerCase()}`}>
                  {game.difficulty}
                </span>
                {currentGame.id === game.id && (
                  <span className="playing-badge">Playing</span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {position === 'left' && (
        <div className="sidebar-footer">
          <p className="total-games">{games.length} Games Available</p>
        </div>
      )}
    </aside>
  )
}
