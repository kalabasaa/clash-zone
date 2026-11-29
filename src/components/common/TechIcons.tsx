type IconProps = { size?: number; className?: string }

export function ReactIcon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.3" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  )
}

export function TypeScriptIcon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 9h5M10.5 9v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M15 16c0 .9.8 1.4 1.7 1.4s1.6-.5 1.6-1.3c0-2-3.3-1.1-3.3-3.1 0-.9.8-1.4 1.6-1.4s1.5.4 1.6 1.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ViteIcon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 20 5.5 18.3 20 12 22 5.7 20 4 5.5 12 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m9 10 3 4 3-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RouterIcon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7l8 10M6 8.2V14a4 4 0 0 0 4 4h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function ComponentIcon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Html5Icon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7 7h10l-.4 4H8l.2 2.3 3.8 1 3.8-1 .3-3.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Css3Icon({ size = 16, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M16 7H8l.3 3h6.4l-.3 3.3-2.4.8-2.4-.8-.1-1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type LogoProps = { size?: number | string; className?: string }

export function ReactLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g clipPath="url(#react-a)"><path fill="#61dafb" d="M50.307 58.816a8.816 8.816 0 1 0 0-17.632 8.816 8.816 0 0 0 0 17.632"/><path stroke="#61dafb" strokeWidth="5" d="M97.613 50c0 9.976-21.18 18.063-47.306 18.063C24.18 68.063 3 59.976 3 50s21.18-18.062 47.307-18.062c26.126 0 47.306 8.086 47.306 18.062Z"/><path stroke="#61dafb" strokeWidth="5" d="M73.96 90.969c-8.64 4.988-26.233-9.311-39.296-31.938s-16.65-45.012-8.01-50c8.638-4.988 26.232 9.311 39.295 31.938s16.65 45.012 8.01 50Z"/><path stroke="#61dafb" strokeWidth="5" d="M26.653 90.969c-8.639-4.988-5.052-27.374 8.011-50S65.321 4.043 73.96 9.03c8.64 4.988 5.053 27.374-8.01 50-13.065 22.628-30.659 36.927-39.298 31.94Z"/></g><defs><clipPath id="react-a"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>
  )
}

export function TypeScriptLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g clipPath="url(#typescript-a)"><path fill="#017acb" d="M0 0h100v100H0z"/><path fill="#fff" d="M48.016 37.031h4.797v8.282h-12.97v36.843l-.343.094c-.469.125-6.64.125-7.969-.016l-1.062-.093V45.312H17.5v-8.28l4.11-.048c2.25-.03 8.03-.03 12.843 0 4.813.032 10.906.047 13.563.047m36.61 41.219c-1.907 2.016-3.954 3.14-7.36 4.063-1.485.406-1.735.421-5.078.406-3.344-.016-3.61-.016-5.235-.438-4.203-1.078-7.594-3.187-9.906-6.172-.656-.843-1.734-2.593-1.734-2.812 0-.063.156-.203.359-.297s.625-.36.969-.562c.343-.204.968-.579 1.39-.797.422-.22 1.64-.938 2.703-1.579 1.063-.64 2.032-1.156 2.141-1.156.11 0 .313.219.469.485.937 1.578 3.125 3.593 4.672 4.28.953.407 3.062.86 4.078.86.937 0 2.656-.406 3.578-.828.984-.453 1.484-.906 2.078-1.812.406-.641.453-.813.438-2.032 0-1.125-.063-1.437-.375-1.953-.875-1.437-2.063-2.187-6.875-4.312-4.97-2.203-7.204-3.516-9.016-5.282-1.344-1.312-1.61-1.67-2.453-3.312-1.094-2.11-1.235-2.797-1.25-5.937-.016-2.204.031-2.922.265-3.672.329-1.125 1.391-3.297 1.875-3.844 1-1.172 1.36-1.531 2.063-2.11 2.125-1.75 5.438-2.906 8.61-3.015.359 0 1.546.062 2.656.14 3.187.266 5.359 1.047 7.453 2.72 1.578 1.25 3.968 4.187 3.734 4.577-.156.235-6.39 4.391-6.797 4.516-.25.078-.422-.016-.765-.422-2.125-2.547-2.985-3.094-5.047-3.219-1.469-.093-2.25.078-3.235.735-1.03.687-1.53 1.734-1.53 3.187.015 2.125.827 3.125 3.827 4.61 1.938.953 3.594 1.734 3.719 1.734.188 0 4.203 2 5.25 2.625 4.875 2.86 6.86 5.797 7.375 10.86.375 3.812-.703 7.296-3.047 9.765"/></g><defs><clipPath id="typescript-a"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>
  )
}

export function ViteLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g clipPath="url(#vite-a)"><path fill="url(#vite-b)" d="M98.848 14.801 52.731 98.695a2.486 2.486 0 0 1-4.365.019L1.336 14.808c-1.054-1.878.525-4.153 2.617-3.773L50.12 19.43c.294.053.596.053.89-.002l45.2-8.381c2.086-.387 3.672 1.871 2.638 3.753"/><path fill="url(#vite-c)" d="M72.111.025 37.984 6.828c-.273.054-.52.2-.703.412a1.3 1.3 0 0 0-.307.764l-2.1 36.07a1.3 1.3 0 0 0 .442 1.05 1.25 1.25 0 0 0 1.091.268l9.502-2.23c.889-.21 1.692.587 1.51 1.496l-2.824 14.064c-.19.946.684 1.755 1.592 1.474l5.87-1.813c.909-.281 1.783.53 1.59 1.477l-4.486 22.09c-.28 1.382 1.526 2.135 2.28.951l.503-.791 27.81-56.46c.465-.946-.338-2.024-1.358-1.823l-9.781 1.92c-.92.18-1.701-.69-1.442-1.605l6.384-22.513c.26-.917-.526-1.788-1.446-1.604"/></g><defs><linearGradient id="vite-b" x1=".187" x2="51.038" y1="17.805" y2="85.688" gradientUnits="userSpaceOnUse"><stop stopColor="#41d1ff"/><stop offset="1" stopColor="#bd34fe"/></linearGradient><linearGradient id="vite-c" x1="54.398" x2="64.98" y1="1.872" y2="73.224" gradientUnits="userSpaceOnUse"><stop stopColor="#ffea83"/><stop offset=".083" stopColor="#ffdd35"/><stop offset="1" stopColor="#ffa800"/></linearGradient><clipPath id="vite-a"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>
  )
}

export function RouterLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M30.636 59.339c-4.968 0-9.017-4.081-9.017-9.085s4.05-9.085 9.017-9.085c4.968 0 9.017 4.081 9.017 9.085 0 5-4.053 9.085-9.017 9.085M8.985 77.377c-4.96-.01-9-4.11-8.985-9.114a9.067 9.067 0 0 1 9.05-9.056c4.964.01 9.002 4.11 8.984 9.117a9.07 9.07 0 0 1-9.049 9.053m82.066 0a9.07 9.07 0 0 1-9.089-9.017c-.025-5.011 3.996-9.125 8.953-9.15A9.07 9.07 0 0 1 100 68.224c.028 5.007-3.996 9.124-8.95 9.153"/><path fill="#f44250" d="M74.15 41.698c-2.452-.765-5.072-1.083-7.642-1.362-3.974-.429-5.557-1.98-6.23-5.961-.378-2.223-.907-4.503-1.868-6.523-1.834-3.842-6.13-5.564-10.443-4.582-3.646.833-6.673 4.46-6.841 8.185-.193 4.246 2.237 7.873 6.412 9.124 1.983.597 4.092.894 6.161 1.047 3.8.276 5.068 1.409 6.094 3.138.65 1.094 1.276 2.17 1.276 5.422 0 3.256-.633 4.332-1.276 5.422-1.026 1.73-2.295 2.859-6.094 3.141-2.073.15-4.181.45-6.161 1.047-4.175 1.255-6.605 4.875-6.412 9.128.168 3.72 3.199 7.348 6.84 8.181 4.314.987 8.61-.74 10.444-4.582.965-2.015 1.49-4.3 1.869-6.522.675-3.982 2.259-5.53 6.23-5.962 2.573-.278 5.189-.6 7.64-1.365 3.721-1.161 5.958-4.632 5.958-8.488 0-3.853-2.237-7.32-5.957-8.488"/></svg>
  )
}

export function Html5Logo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#e44d26" d="M14.021 90.034 6 0h88.187l-8.022 89.985L50.02 100"/><path fill="#f16529" d="M50.093 92.344V7.39h36.048l-6.88 76.811"/><path fill="#ebebeb" d="M22.383 18.4h27.71v11.036H34.488L35.51 40.74h14.584v11.01H25.397zm3.5 38.893h11.084l.778 8.823 12.348 3.306v11.521l-22.654-6.32"/><path fill="#fff" d="M77.706 18.4H50.044v11.036h26.64zm-2.018 22.34H50.044v11.035h13.612l-1.288 14.341-12.324 3.306v11.473l22.606-6.271"/></svg>
  )
}

export function Css3Logo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#264de4" d="m94.175 0-8.033 89.99L50.034 100l-36.01-9.996L6 0z"/><path fill="#2965f1" d="m79.265 84.26 6.864-76.9H50.087v84.988z"/><path fill="#ebebeb" d="m24.396 40.74.99 11.039h24.701V40.74zm25.692-22.342h-27.68l1.003 11.038h26.676zm-.001 62.495V69.408l-.048.013-12.294-3.32-.786-8.803H25.878l1.547 17.332 22.612 6.277z"/><path fill="#fff" d="m63.642 51.779-1.281 14.316-12.312 3.323v11.484l22.63-6.272.166-1.865 2.594-29.06.27-2.965L77.7 18.398H50.05v11.038h15.555L64.599 40.74H50.05v11.04z"/></svg>
  )
}

export function GitLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g clipPath="url(#git-a)"><path fill="#de4c36" d="M98.114 45.544 54.454 1.886a6.44 6.44 0 0 0-9.108 0l-9.066 9.066 11.5 11.501a7.65 7.65 0 0 1 7.869 1.834 7.66 7.66 0 0 1 1.817 7.916L68.55 43.287c2.682-.923 5.776-.326 7.918 1.82a7.66 7.66 0 0 1 0 10.836 7.662 7.662 0 0 1-12.508-8.335L53.623 37.271v27.202a7.663 7.663 0 0 1 2.026 12.288 7.66 7.66 0 0 1-10.836 0 7.663 7.663 0 0 1 2.508-12.51V36.795a7.6 7.6 0 0 1-2.508-1.672 7.66 7.66 0 0 1-1.651-8.377l-11.338-11.34L1.887 45.344a6.44 6.44 0 0 0 0 9.11l43.661 43.659a6.44 6.44 0 0 0 9.108 0l43.458-43.457a6.444 6.444 0 0 0 0-9.11"/></g><defs><clipPath id="git-a"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>
  )
}

export function JavaScriptLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g clipPath="url(#javascript-a)"><path fill="#f7df1e" d="M100 0H0v100h100z"/><path fill="#000" d="M67.175 78.125c2.014 3.29 4.634 5.707 9.27 5.707 3.893 0 6.38-1.946 6.38-4.635 0-3.222-2.555-4.364-6.84-6.238l-2.35-1.008c-6.781-2.89-11.286-6.508-11.286-14.159 0-7.047 5.37-12.413 13.762-12.413 5.975 0 10.27 2.08 13.365 7.524l-7.317 4.699c-1.612-2.89-3.35-4.027-6.048-4.027-2.752 0-4.497 1.746-4.497 4.027 0 2.819 1.746 3.96 5.778 5.706l2.35 1.006c7.983 3.424 12.491 6.915 12.491 14.762 0 8.46-6.646 13.096-15.571 13.096-8.727 0-14.365-4.16-17.124-9.61zm-33.196.815c1.477 2.619 2.82 4.833 6.048 4.833 3.087 0 5.035-1.208 5.035-5.905V45.916h9.397v32.08c0 9.73-5.705 14.158-14.032 14.158-7.524 0-11.881-3.894-14.097-8.583z"/></g><defs><clipPath id="javascript-a"><path fill="#fff" d="M0 0h100v100H0z"/></clipPath></defs></svg>
  )
}

export function PhotoshopLogo({ size = '100%', className }: LogoProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#001e36" d="M17.708 1h64.584C92.083 1 100 8.917 100 18.708v62.084c0 9.791-7.917 17.708-17.708 17.708H17.708C7.917 98.5 0 90.583 0 80.792V18.708C0 8.917 7.917 1 17.708 1"/><path fill="#31a8ff" d="M22.5 69.375V26.5c0-.292.125-.458.417-.458.708 0 1.375 0 2.333-.042 1-.042 2.042-.042 3.167-.083 1.125-.042 2.333-.042 3.625-.084 1.291-.041 2.541-.041 3.791-.041 3.417 0 6.25.416 8.584 1.291 2.083.709 4 1.875 5.583 3.417a13.3 13.3 0 0 1 3.042 4.75A16 16 0 0 1 54 40.667q0 5.374-2.5 8.875c-1.667 2.333-4 4.083-6.708 5.083-2.834 1.042-5.959 1.417-9.375 1.417-1 0-1.667 0-2.084-.042-.416-.042-1-.042-1.791-.042v13.375c.041.292-.167.542-.459.584H23c-.333 0-.5-.167-.5-.542m9.083-35.292v14c.584.042 1.125.084 1.625.084h2.209c1.625 0 3.25-.25 4.791-.75 1.334-.375 2.5-1.167 3.417-2.209.875-1.041 1.292-2.458 1.292-4.291a6.86 6.86 0 0 0-.959-3.709c-.708-1.083-1.708-1.916-2.916-2.375-1.542-.625-3.209-.875-4.917-.833-1.083 0-2.042 0-2.833.042-.834-.042-1.417 0-1.709.041M80 45.542c-1.25-.667-2.583-1.125-4-1.417-1.542-.333-3.083-.542-4.667-.542-.833-.041-1.708.084-2.5.292-.541.125-1 .417-1.291.833-.209.334-.334.75-.334 1.125s.167.75.417 1.084c.375.458.875.833 1.417 1.125C70 48.542 71 49 72 49.417a30.2 30.2 0 0 1 6.417 3.041 9.7 9.7 0 0 1 3.291 3.459c.667 1.333 1 2.791.959 4.291a9.7 9.7 0 0 1-1.625 5.542 10.44 10.44 0 0 1-4.667 3.708c-2.042.875-4.542 1.334-7.542 1.334a28.7 28.7 0 0 1-5.666-.542 16.8 16.8 0 0 1-4.25-1.333c-.292-.167-.5-.459-.459-.792v-7.25c0-.125.042-.292.167-.375s.25-.042.375.042a17.8 17.8 0 0 0 5.167 2.041 19.4 19.4 0 0 0 4.916.625c1.584 0 2.709-.208 3.459-.583.666-.292 1.125-1 1.125-1.75 0-.583-.334-1.125-1-1.667-.667-.541-2.042-1.166-4.084-1.958a25.5 25.5 0 0 1-5.916-3 10.8 10.8 0 0 1-3.167-3.542 8.94 8.94 0 0 1-.958-4.25c0-1.791.5-3.5 1.416-5.041 1.042-1.667 2.584-3 4.375-3.834 1.959-1 4.417-1.458 7.375-1.458 1.709 0 3.459.125 5.167.375 1.25.167 2.458.5 3.583.958.167.042.334.209.417.375.042.167.083.334.083.5v6.792a.51.51 0 0 1-.208.417c-.375.083-.583.083-.75 0"/></svg>
  )
}