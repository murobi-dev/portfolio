/**
 * The PNG keeps a small transparent margin around the wax so the shape is never
 * clipped, which is why the box is set a little larger than the ~111px the wax
 * itself is meant to read at.
 */
export function Seal({ style }) {
  return (
    <img
      src="/seal.png"
      alt=""
      width="440"
      height="440"
      draggable="false"
      style={style}
      className="seal size-[95px] select-none md:size-[120px]"
    />
  )
}
