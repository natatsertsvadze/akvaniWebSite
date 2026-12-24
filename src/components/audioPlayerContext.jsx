
import { createContext, useContext, useRef, useState } from 'react'

const AudioPlayerContext = createContext(null)

export function AudioPlayerProvider({ children }) {
  const audioRef = useRef(null)

  const [playlist, setPlaylist] = useState([])
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(1)

  function setVolume(value) {
    const newVolume = Math.max(0, Math.min(1, Number(value)))
    setVolumeState(newVolume)

    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  function playTrack(track, tracks = null) {
    if (!track?.audio) return

    const newPlaylist = tracks?.length
      ? tracks
      : [track]

    setPlaylist(newPlaylist)
    setCurrentTrack(track)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
  }

  function selectTrack(track) {
    if (!track?.audio) return

    setCurrentTrack(track)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(true)
  }

  function togglePlay() {
    if (!currentTrack) return
    setIsPlaying(previous => !previous)
  }

  function restart() {
    if (!audioRef.current) return

    audioRef.current.currentTime = 0
    setCurrentTime(0)
    setIsPlaying(true)
  }

  function skip(seconds) {
    if (!audioRef.current) return

    audioRef.current.currentTime = Math.max(
      0,
      Math.min(audioRef.current.currentTime + seconds, duration || 0)
    )
  }

  function seek(time) {
    if (!audioRef.current) return

    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  function closePlayer() {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current.removeAttribute('src')
      audioRef.current.load()
    }

    setPlaylist([])
    setCurrentTrack(null)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
  }

  return (
    <AudioPlayerContext.Provider
      value={{
        audioRef,
        playlist,
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        setVolume,
        setCurrentTime,
        setDuration,
        playTrack,
        selectTrack,
        togglePlay,
        restart,
        skip,
        seek,
        closePlayer
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  )
}

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext)

  if (!context) {
    throw new Error(
      'useAudioPlayer must be used inside AudioPlayerProvider'
    )
  }

  return context
}
