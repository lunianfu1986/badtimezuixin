'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Navigation from './components/Navigation'
import GameContainer from './components/GameContainer'
import GameSidebar from './components/GameSidebar'
import GameInfo from './components/GameInfo'
import Footer from './components/Footer'
import { games, getGameBySlug, searchGames, type Game } from './utils/gamesData'

export default function Home() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const gameSlug = searchParams?.get('game') || 'bad-time-simulator'
  
  const [currentGame, setCurrentGame] = useState<Game>(
    getGameBySlug(gameSlug) || games[0]
  )
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Game[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 更新 URL 和当前游戏
  const switchGame = useCallback((game: Game) => {
    setCurrentGame(game)
    setIsLoading(true)
    setError(null)
    setIsSearching(false)
    setSearchTerm('')
    
    // 更新 URL
    const newUrl = `/?game=${game.slug}`
    window.history.pushState({}, '', newUrl)
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // 搜索功能
  const handleSearch = useCallback(() => {
    if (!searchTerm.trim()) {
      setIsSearching(false)
      setSearchResults([])
      return
    }
    
    const results = searchGames(searchTerm)
    setSearchResults(results)
    setIsSearching(true)
    
    // 如果只有一个结果，直接切换到该游戏
    if (results.length === 1) {
      switchGame(results[0])
    }
  }, [searchTerm, switchGame])

  // 监听 URL 变化
  useEffect(() => {
    const game = getGameBySlug(gameSlug)
    if (game && game.id !== currentGame.id) {
      setCurrentGame(game)
      setIsLoading(true)
    }
  }, [gameSlug, currentGame.id])

  // 加载超时处理
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false)
        setError('Game loading timeout. Please refresh the page.')
      }
    }, 20000)

    return () => clearTimeout(timeout)
  }, [isLoading])

  // 监听全屏变化
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const reloadGame = useCallback(() => {
    setIsLoading(true)
    setError(null)
    const iframe = document.getElementById('gameFrame') as HTMLIFrameElement
    if (iframe) {
      iframe.src = iframe.src
    }
  }, [])

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      el.classList.add('highlight-section')
      setTimeout(() => el.classList.remove('highlight-section'), 2000)
    }
  }, [])

  const toggleFullscreen = useCallback(async () => {
    try {
      const gameContainer = document.getElementById('game-container')
      if (!gameContainer) return

      if (!document.fullscreenElement) {
        await gameContainer.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.error('Fullscreen error:', error)
      setIsFullscreen(!isFullscreen)
    }
  }, [isFullscreen])

  // 关闭搜索结果
  const closeSearch = useCallback(() => {
    setIsSearching(false)
    setSearchTerm('')
    setSearchResults([])
  }, [])

  return (
    <>
      <Navigation 
        scrollTo={scrollTo}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
        currentGame={currentGame}
      />

      <main id="main-content" className="container-with-sidebar">
        {/* 左侧游戏列表 */}
        <GameSidebar 
          games={games}
          currentGame={currentGame}
          onGameSelect={switchGame}
        />

        {/* 中间主要内容区 */}
        <div className="main-content">
          {/* 搜索结果覆盖层 */}
          {isSearching && (
            <div className="search-overlay">
              <div className="search-results">
                <div className="search-header">
                  <h3>Search Results ({searchResults.length})</h3>
                  <button onClick={closeSearch} className="close-search">✕</button>
                </div>
                
                {searchResults.length === 0 ? (
                  <div className="no-results">
                    <p>No games found for "{searchTerm}"</p>
                    <p className="suggestion">Try: "sans", "rhythm", "trio", "bullet hell"</p>
                  </div>
                ) : (
                  <div className="search-results-grid">
                    {searchResults.map(game => (
                      <div 
                        key={game.id}
                        className="search-result-card"
                        onClick={() => {
                          switchGame(game)
                          closeSearch()
                        }}
                      >
                        <div className="result-thumbnail">
                          <img src={game.thumbnail} alt={game.name} />
                        </div>
                        <div className="result-info">
                          <h4>{game.name}</h4>
                          <p className="result-difficulty">{game.difficulty}</p>
                          <p className="result-desc">{game.description.slice(0, 100)}...</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 游戏容器 */}
          <GameContainer 
            game={currentGame}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            isFullscreen={isFullscreen}
            toggleFullscreen={toggleFullscreen}
            reloadGame={reloadGame}
            error={error}
          />

          {/* 游戏信息 */}
          <GameInfo game={currentGame} />
        </div>

        {/* 右侧推荐游戏 */}
        <GameSidebar 
          games={games.filter(g => g.id !== currentGame.id)}
          currentGame={currentGame}
          onGameSelect={switchGame}
          position="right"
        />
      </main>

      <Footer />
    </>
  )
}
