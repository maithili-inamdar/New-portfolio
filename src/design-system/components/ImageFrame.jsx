import './ImageFrame.css'

/**
 * Reusable wrapper for portfolio visuals. Always fills its container
 * width and clips to the chosen aspect ratio.
 * ratio: any "W:H" pair (e.g. '1:1', '4:3', '3:4', '16:9', '21:9') or
 *   'auto' to keep the image's natural ratio. Different projects can
 *   use different ratios - consistency comes from radius/spacing/fit,
 *   not from forcing one shape onto every image.
 * radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' (default 'lg', the
 *   standard radius for cards/images). 'full' + ratio '1:1' gives a
 *   circular frame, e.g. for a personal photo - either square or
 *   circular treatment is supported, nothing is decided here.
 * fit: 'cover' (default, fills and crops - right for photos/screens)
 *   | 'contain' (shows the whole image, letterboxed - right for a
 *   graphic/illustration where cropping would cut off part of it)
 * When no src is given, renders a neutral placeholder block instead
 * of an image, useful while real visuals aren't ready yet.
 */
function ImageFrame({
  src,
  alt = '',
  ratio = '4:3',
  radius = 'lg',
  fit = 'cover',
  caption,
  className = '',
  ...rest
}) {
  const ratioValue = ratio === 'auto' ? undefined : ratio.replace(':', ' / ')

  return (
    <figure className={`ds-image-frame ${className}`}>
      <div
        className={`ds-image-frame__box ds-image-frame__box--radius-${radius}`}
        style={ratioValue ? { aspectRatio: ratioValue } : undefined}
        {...rest}
      >
        {src ? (
          <img src={src} alt={alt} className={`ds-image-frame__img ds-image-frame__img--${fit}`} />
        ) : (
          <div className="ds-image-frame__placeholder" role="img" aria-label={alt || 'Image placeholder'} />
        )}
      </div>
      {caption && <figcaption className="ds-image-frame__caption ds-text-caption">{caption}</figcaption>}
    </figure>
  )
}

export default ImageFrame
