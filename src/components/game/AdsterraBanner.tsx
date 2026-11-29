'use client'

import { useEffect, useRef } from 'react'

export default function AdsterraBanner() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const configScript = document.createElement('script')
    configScript.type = 'text/javascript'
    configScript.text = `
      atOptions = {
        'key' : '9991cf293084fa59f846fdeae0508c94',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    `

    const adScript = document.createElement('script')
    adScript.type = 'text/javascript'
    adScript.setAttribute('data-cfasync', 'false')
    adScript.src = 'https://bicea.org/22/9991cf293084fa59f846fdeae0508c94'

    container.appendChild(configScript)
    container.appendChild(adScript)

    return () => {
      container.innerHTML = ''
    }
  }, [])

  return (
    <div className="w-full flex justify-center my-2">
      <div ref={containerRef} className="min-h-[50px] w-[320px] flex items-center justify-center" />
    </div>
  )
}
