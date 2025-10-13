export function LynxLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Lynx Logo"
      >
        {/* Lynx silhouette */}
        <path
          d="M20 5C15 5 12 8 10 12C8 16 7 20 8 24C9 28 12 30 15 31C15 31 14 28 15 26C16 24 18 23 20 23C22 23 24 24 25 26C26 28 25 31 25 31C28 30 31 28 32 24C33 20 32 16 30 12C28 8 25 5 20 5Z"
          fill="currentColor"
        />
        {/* Ears */}
        <path d="M12 8L10 4L11 8M28 8L30 4L29 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="16" cy="15" r="1.5" fill="currentColor" />
        <circle cx="24" cy="15" r="1.5" fill="currentColor" />
      </svg>
      <span className="text-2xl font-serif font-bold text-foreground">Lynx</span>
    </div>
  )
}
