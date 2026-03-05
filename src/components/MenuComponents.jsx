import React from "react";
import { Link, useLocation } from "react-router-dom";

// icons
import { LuLayoutDashboard } from "react-icons/lu";
import { PiStudent } from "react-icons/pi";
import { SiGoogleclassroom } from "react-icons/si";
import { TbReport } from "react-icons/tb";
import { TbSettingsCog } from "react-icons/tb";
import { AiOutlineLogout } from "react-icons/ai";

const MenuComponents = () => {
  const menus = [
    {
      id: 1,
      name: "Dashboard",
      path: "/dashboard",
      icons: LuLayoutDashboard,
    },
    {
      id: 2,
      name: "Students",
      path: "/students",
      icons: PiStudent,
    },
    {
      id: 3,
      name: "Classes",
      path: "/classes",
      icons: SiGoogleclassroom,
    },
    {
      id: 4,
      name: "Reports",
      path: "/reports",
      icons: TbReport,
    },
    {
      id: 5,
      name: "Settings",
      path: "/Settings",
      icons: TbSettingsCog,
    },
    {
      id: 6,
      name: "Logout",
      path: "/logout",
      icons: AiOutlineLogout,
    },
  ];

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="flex flex-col gap-2">
      {menus.map((item) => (
        <Link
          to={item.path}
          key={item.id}
          className={`flex items-center p-2 px-2.5 gap-2.5 rounded-lg transition-all duration-300 justify-center xl:justify-start ${
            currentPath === item.path || currentPath.startsWith(item.path + "/")
              ? "bg-white text-blue-400"
              : "text-white hover:bg-white hover:text-blue-400"
          }`}
        >
          <div>
            <item.icons className="text-xl" />
          </div>
          <h1 className="hidden xl:block">{item.name}</h1>
        </Link>
      ))}
    </div>
  );
};

export default MenuComponents;
