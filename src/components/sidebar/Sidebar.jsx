import "./Sidebar.scss";

// icons
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import ProductionQuantityLimitsOutlinedIcon from "@mui/icons-material/ProductionQuantityLimitsOutlined";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import QueryStatsOutlinedIcon from "@mui/icons-material/QueryStatsOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

export const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="top">
                <span className="logo">MS. Admin</span>
            </div>
            <hr />
            <div className="center">
                <div className="">
                    <ul>
                        <p className="title">MAIN</p>
                        <li>
                            <DashboardOutlinedIcon className="icon" />
                            <span>Dashboard</span>
                        </li>

                        <p className="title">LIST</p>
                        <li>
                            <GroupAddOutlinedIcon className="icon" />
                            <span>Users</span>
                        </li>
                        <li>
                            <ProductionQuantityLimitsOutlinedIcon className="icon" />
                            <span>Products</span>
                        </li>
                        <li>
                            <ListAltOutlinedIcon className="icon" />
                            <span>Orders</span>
                        </li>
                        <li>
                            <LocalShippingOutlinedIcon className="icon" />
                            <span>Delivery</span>
                        </li>

                        <p className="title">USEFUL LINKS</p>
                        <li>
                            <QueryStatsOutlinedIcon className="icon" />
                            <span>Stats</span>
                        </li>
                        <li>
                            <NotificationsActiveOutlinedIcon className="icon" />
                            <span>Notifications</span>
                        </li>

                        <p className="title">SERVICE</p>
                        <li>
                            <FavoriteBorderOutlinedIcon className="icon" />
                            <span>System health</span>
                        </li>
                        <li>
                            <LoginOutlinedIcon className="icon" />
                            <span>Logs</span>
                        </li>
                        <li>
                            <SettingsOutlinedIcon className="icon" />
                            <span>Settings</span>
                        </li>

                        <p className="title">USER</p>
                        <li>
                            <PersonOutlinedIcon className="icon" />
                            <span>Profile</span>
                        </li>
                        <li>
                            <LogoutOutlinedIcon className="icon" />
                            <span>Log Out</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="bottom">
                <div className="coloroption"></div>
                <div className="coloroption"></div>
            </div>
        </div>
    );
};
