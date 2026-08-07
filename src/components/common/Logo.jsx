import { Link } from "react-router-dom";
import logoImage from "../../assets/logos/devsole-logo.jpeg";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center"
      aria-label="DevSolve Home"
    >
      <img
        src={logoImage}
        alt="DevSolve"
        className="h-7 w-auto object-contain sm:h-8 lg:h-9"
      />
    </Link>
  );
};

export default Logo;