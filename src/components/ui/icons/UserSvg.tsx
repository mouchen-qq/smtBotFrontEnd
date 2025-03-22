interface SvgProps{
    classNames?:string;
}

export const UserSvg:React.FC<SvgProps> = ({classNames = "", ...rest}) => {
    return (
      <svg
      xmlns="http://www.w3.org/2000/svg"
      className={classNames}
      fill="none"
      viewBox="0 0 24 24"
      {...rest}
    >
    <g id="SVGRepo_iconCarrier" stroke="#000" strokeWidth="1.5">
      <circle cx="12" cy="6" r="4"></circle>
      <path
        strokeLinecap="round"
        d="M15 20.615c-.91.247-1.926.385-3 .385-3.866 0-7-1.79-7-4s3.134-4 7-4 7 1.79 7 4c0 .345-.077.68-.22 1"
      ></path>
    </g>
  </svg>
)
}