import "./Navbar.scss";
import SearchIcon from "@mui/icons-material/Search";
import LanguageIcon from "@mui/icons-material/Language";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import FullscreenExitOutlinedIcon from "@mui/icons-material/FullscreenExitOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import ListOutlinedIcon from "@mui/icons-material/ListOutlined";
import profile from "../../assets/profile.webp";

export const Navbar = () => {
    return (
        <div className="navbar">
            <div className="wrapper">
                <div className="Search">
                    <input type="text" placeholder="Search..." />
                    <SearchIcon />
                </div>

                <div className="items-container">
                    <div className="items">
                        English
                        <LanguageIcon className="icon" />
                    </div>
                    <div className="items">
                        <DarkModeOutlinedIcon className="icon" />
                    </div>
                    <div className="items">
                        <FullscreenExitOutlinedIcon className="icon" />
                    </div>
                    <div className="items">
                        <NotificationsOutlinedIcon className="icon" />
                    </div>
                    <div className="items">
                        <ChatOutlinedIcon className="icon" />
                    </div>
                    <div className="items">
                        <ListOutlinedIcon className="icon" />
                    </div>
                    <div className="profile">
                        <img src={profile} alt="Profile" />
                    </div>
                </div>
            </div>
        </div>
    );
};
