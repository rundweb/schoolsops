import axios from "axios";
import React, { useEffect, useState } from "react";

// icons
import { PiStudent } from "react-icons/pi";
import { SiGoogleclassroom } from "react-icons/si";
import { TbReport } from "react-icons/tb";
import { TbSettingsCog } from "react-icons/tb";
import { RiArrowRightUpLongLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const DashboardCard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("/data/dashboard.json")
      .then((res) => setData(res.data.cards))
      .catch((err) => console.error(err));
  }, []);

  const iconMap = {
    students: PiStudent,
    classes: SiGoogleclassroom,
    active: TbReport,
    attendance: TbSettingsCog,
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6 items-center">
      {data.map((item) => {
        const IconComponent = iconMap[item.icon];

        return (
          <Link
            to={""}
            key={item.id}
            className="flex items-center justify-between bg-white p-6 rounded-xl gap-4 shadow-md hover:-translate-y-1 hover: duration-300 ease-in-out transition-all "
          >
            <div className="w-14 h-14 bg-blue-50 rounded-full text-blue-400 flex items-center justify-center text-2xl">
              {IconComponent && <IconComponent />}
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <h1 className="text-gray-700 tracking-wide text-sm font-semibold">
                {item.name}
              </h1>
              <h2 className="text-lg font-semibold tracking-wide text-gray-800">
                {item.value}
                {item.suffix}
              </h2>
            </div>
            <div>
              <RiArrowRightUpLongLine className="text-gray-700 text-2xl" />
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardCard;
