export default function Icon({ name, size=28, className = ''}) {
    return (
        <svg width={size} height={size} className={className} fill="currentColor" aria-hidden="true" focusable="false">
            <use href={`/assets/sprite.svg#${name}`} />
        </svg>
    )
}