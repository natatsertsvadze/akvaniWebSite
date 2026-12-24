
import { useEffect, useRef } from 'react'
import './CradleAnimation.css'
import cradle from '../../assets/cradle-cropped.png'

function AkvaniAnimation() {
  const cradleRef = useRef(null)

  useEffect(() => {
    const cradle = cradleRef.current
    const container = document.querySelector('.app-container')
    const header = document.querySelector('.site-header')
    const footer = document.querySelector('.site-footer')

    if (!cradle || !container || !header || !footer) return

    let x = 100
    let y = header.getBoundingClientRect().bottom -
      container.getBoundingClientRect().top + 20

    const speedX = 180
    const speedY = 140

    let dx = speedX
    let dy = speedY

    let previousTime = null
    let animationFrame

    const move = (time) => {
      if (previousTime === null) previousTime = time

      const deltaTime = Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time

      const containerRect = container.getBoundingClientRect()
      const headerRect = header.getBoundingClientRect()
      const footerRect = footer.getBoundingClientRect()

      const width = cradle.offsetWidth
      const height = cradle.offsetHeight

      const edgeGap = 8

const minX = edgeGap
const maxX = container.clientWidth - width - edgeGap

const minY = headerRect.bottom - containerRect.top + edgeGap
const maxY = footerRect.top - containerRect.top - height - edgeGap

      x += dx * deltaTime
      y += dy * deltaTime

      if (x >= maxX) {
        x = maxX
        dx = -speedX
      } else if (x <= minX) {
        x = minX
        dx = speedX
      }

      if (y >= maxY) {
        y = maxY
        dy = -speedY
      } else if (y <= minY) {
        y = minY
        dy = speedY
      }

      cradle.style.transform = `translate(${x}px, ${y}px)`

      animationFrame = requestAnimationFrame(move)
    }

    animationFrame = requestAnimationFrame(move)

    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <div className="bouncing-cradle" ref={cradleRef}>
      <img src={cradle} alt="" />
    </div>
  )
}

export default AkvaniAnimation