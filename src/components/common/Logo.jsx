import { Link } from "react-router-dom";
import logoImage from "../../assets/logos/devsole-logo.jpeg";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex h-9 w-28 shrink-0 items-center sm:h-10 sm:w-32"
      aria-label="DevSolve Home"
    >
      <img
        src={logoImage}
        alt="DevSolve"
        width="128"
        height="40"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </Link>
  );
};

export default Logo;