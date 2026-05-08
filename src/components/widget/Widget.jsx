// Widgets.jsx
import "./widget.scss";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";

export const Widgets = () => {
    const data = [
        {
            title: "USERS",
            count: "1,250",
            link: "See all users",
            percentage: 20,
            positive: true,
            icon: <PersonOutlineOutlinedIcon className="icon users" />,
        },
        {
            title: "ORDERS",
            count: "540",
            link: "View all orders",
            percentage: 12,
            positive: false,
            icon: <ShoppingCartOutlinedIcon className="icon orders" />,
        },
        {
            title: "EARNINGS",
            count: "$12.4K",
            link: "View net earnings",
            percentage: 18,
            positive: true,
            icon: <MonetizationOnOutlinedIcon className="icon earnings" />,
        },
        {
            title: "BALANCE",
            count: "$4.2K",
            link: "See details",
            percentage: 20,
            positive: true,
            icon: <AccountBalanceWalletOutlinedIcon className="icon balance" />,
        },
    ];

    return (
        <div className="widgets">
            {data.map((item, index) => (
                <div className="widget" key={index}>
                    <div className="left">
                        <span className="title">{item.title}</span>
                        <span className="counter">{item.count}</span>
                        <span className="link">{item.link}</span>
                    </div>

                    <div className="right">
                        <div
                            className={`percentage ${
                                item.positive ? "positive" : "negative"
                            }`}
                        >
                            {item.positive ? (
                                <KeyboardArrowUpOutlinedIcon />
                            ) : (
                                <KeyboardArrowDownOutlinedIcon />
                            )}

                            {item.percentage}%
                        </div>

                        {item.icon}
                    </div>
                </div>
            ))}
        </div>
    );
};