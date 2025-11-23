'use client'

import Link from 'next/link'
import { type Game } from '../utils/gamesData'

interface NavigationProps {
  scrollTo: (id: string) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  handleSearch: () => void
  currentGame: Game
}

export default function Navigation({ 
  scrollTo, 
  searchTerm, 
  setSearchTerm, 
  handleSearch,
  currentGame
}: NavigationProps) {
  return (
    <nav className="top-nav" role="navigation" aria-label="Main navigation">
      <div className="nav-container">
        <Link href="/" className="logo" aria-label="Bad Time Simulator Home">
          💀 Bad Time <span>Simulator</span>
        </Link>
        
        <div className="nav-links">
          <button 
            onClick={() => scrollTo('game')} 
            aria-label="Jump to game section"
            className="nav-link-btn"
          >
            GAME
          </button>
          <button 
            onClick={() => scrollTo('about')}
            aria-label="Jump to about section"
            className="nav-link-btn"
          >
            ABOUT
          </button>
          <button 
            onClick={() => scrollTo('controls')}
            aria-label="Jump to controls section"
            className="nav-link-btn"
          >
            CONTROLS
          </button>
          {currentGame.id === 'bad-time-simulator' && (
            <button 
              onClick={() => scrollTo('modes')}
              aria-label="Jump to game modes section"
              className="nav-link-btn"
            >
              GAME MODES
            </button>
          )}
          <button 
            onClick={() => scrollTo('tips')}
            aria-label="Jump to tips section"
            className="nav-link-btn"
          >
            TIPS
          </button>
        </div>

        <div className="search-box">
          <input 
            type="search"
            placeholder="Search games..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            aria-label="Search games by name or tag"
          />
          <button 
            onClick={handleSearch}
            aria-label="Execute search"
            disabled={!searchTerm.trim()}
          >
            🔍
          </button>
        </div>
      </div>
    </nav>
  )
}
