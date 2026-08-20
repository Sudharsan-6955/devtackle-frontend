import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../constants/navigation";

const NavLinks = ({ mobile = false, onClick }) => {
  return (
    <>
      {NAV_LINKS.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={onClick}
            className={({ isActive }) =>
              `
              flex items-center gap-2
              rounded-full
              transition-colors
              duration-200
              font-medium

              ${
                mobile
                  ? "px-4 py-3 text-base"
                  : "px-3 py-2 text-sm lg:px-3.5 lg:text-sm"
              }

              ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }
            `
            }
          >
            <Icon size={mobile ? 18 : 16} />
            {item.title}
          </NavLink>
        );
      })}
    </>
  );
};

export default NavLinks;