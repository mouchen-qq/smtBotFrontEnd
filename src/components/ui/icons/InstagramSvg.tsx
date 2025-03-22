interface SvgProps{
  classNames:string;
}
export const InstagramSvg:React.FC<SvgProps> = ({classNames, ...rest}) => {
  return (
    <svg
    xmlns="http://www.w3.org/2000/svg"
    className={classNames}
    fill="none"
    viewBox="0 0 32 32"
    {...rest}
  >
  
</svg>
  )
}
