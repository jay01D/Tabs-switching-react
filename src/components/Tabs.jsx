import Interests from "./Interests";
import Profile from "./Profile";
import Settings from "./Settings";
import { useState } from "react";

const Tabs = ({ data, setData }) => {
  const [activetab, setActiveTab] = useState(0);
  const tabs = [
    {
      title: "profile",
      component: Profile,
    },
    {
      title: "interests",
      component: Interests,
    },
    {
      title: "settings",
      component: Settings,
    },
  ];

  const ActiveTab = tabs[activetab].component;

  const handleTabSwitch = (idx) => {
    setActiveTab(idx);
  };

  return (
    <div>
      <div className="tabs-container">
        {tabs.map((t, idx) => (
          <div
            className="tabs-heading"
            key={t.title}
            onClick={() => handleTabSwitch(idx)}
          >
            {t.title}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <ActiveTab data={data} setData={setData} />
      </div>
    </div>
  );
};

export default Tabs;
