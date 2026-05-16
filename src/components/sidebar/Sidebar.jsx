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

import { Link } from "react-router-dom";

export const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="top">
                <Link to="/" style={{ textDecoration: "none" }}>
                    <span className="logo">MS. Admin</span>
                </Link>
            </div>

            <hr />

            <div className="center">
                <ul>
                    <p className="title">MAIN</p>

                    <Link to="/" style={{ textDecoration: "none" }}>
                        <li>
                            <DashboardOutlinedIcon className="icon" />
                            <span>Dashboard</span>
                        </li>
                    </Link>

                    <p className="title">LIST</p>

                    <Link to="/users" style={{ textDecoration: "none" }}>
                        <li>
                            <GroupAddOutlinedIcon className="icon" />
                            <span>Users</span>
                        </li>
                    </Link>

                    <Link to="/products" style={{ textDecoration: "none" }}>
                        <li>
                            <ProductionQuantityLimitsOutlinedIcon className="icon" />
                            <span>Products</span>
                        </li>
                    </Link>

                    <Link to="/orders" style={{ textDecoration: "none" }}>
                        <li>
                            <ListAltOutlinedIcon className="icon" />
                            <span>Orders</span>
                        </li>
                    </Link>

                    <Link to="/delivery" style={{ textDecoration: "none" }}>
                        <li>
                            <LocalShippingOutlinedIcon className="icon" />
                            <span>Delivery</span>
                        </li>
                    </Link>

                    <p className="title">USEFUL LINKS</p>

                    <Link to="/stats" style={{ textDecoration: "none" }}>
                        <li>
                            <QueryStatsOutlinedIcon className="icon" />
                            <span>Stats</span>
                        </li>
                    </Link>

                    <Link
                        to="/notifications"
                        style={{ textDecoration: "none" }}
                    >
                        <li>
                            <NotificationsActiveOutlinedIcon className="icon" />
                            <span>Notifications</span>
                        </li>
                    </Link>

                    <p className="title">SERVICE</p>

                    <Link
                        to="/system-health"
                        style={{ textDecoration: "none" }}
                    >
                        <li>
                            <FavoriteBorderOutlinedIcon className="icon" />
                            <span>System health</span>
                        </li>
                    </Link>

                    <Link to="/logs" style={{ textDecoration: "none" }}>
                        <li>
                            <LoginOutlinedIcon className="icon" />
                            <span>Logs</span>
                        </li>
                    </Link>

                    <Link to="/settings" style={{ textDecoration: "none" }}>
                        <li>
                            <SettingsOutlinedIcon className="icon" />
                            <span>Settings</span>
                        </li>
                    </Link>

                    <p className="title">USER</p>

                    <Link to="/profile" style={{ textDecoration: "none" }}>
                        <li>
                            <PersonOutlinedIcon className="icon" />
                            <span>Profile</span>
                        </li>
                    </Link>

                    <Link to="/login" style={{ textDecoration: "none" }}>
                        <li>
                            <LogoutOutlinedIcon className="icon" />
                            <span>Log Out</span>
                        </li>
                    </Link>
                </ul>
            </div>

            <div className="bottom">
                <div className="coloroption"></div>
                <div className="coloroption"></div>
            </div>
        </div>
    );
};
