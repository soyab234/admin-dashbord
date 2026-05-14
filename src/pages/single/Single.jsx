import "./Single.scss";

import { Sidebar } from "../../components/sidebar/Sidebar";
import { Navbar } from "../../components/navbar/Navbar";
import { Table } from "../../components/table/Table";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

const data = [
    { name: "Jan", total: 700 },
    { name: "Feb", total: 2000 },
    { name: "Mar", total: 1200 },
    { name: "Apr", total: 300 },
    { name: "May", total: 1700 },
    { name: "Jun", total: 600 },
];

export const Single = () => {
    return (
        <div className="single">
            <Sidebar />

            <div className="singleContainer">
                <Navbar />
                <div className="holecontainer">
                    {/* TOP SECTION */}
                    <div className="top">
                        {/* LEFT */}
                        <div className="left">
                            <div className="editButton">Edit</div>

                            <h1 className="title">Information</h1>

                            <div className="item">
                                <img
                                    src="https://i.pravatar.cc/150?img=12"
                                    alt="profile"
                                    className="itemImg"
                                />

                                <div className="details">
                                    <h1 className="itemTitle">Soyab Akhtar</h1>

                                    <div className="detailItem">
                                        <span className="itemKey">Email:</span>
                                        <span className="itemValue">
                                            soyabakhtar234@gmail.com
                                        </span>
                                    </div>

                                    <div className="detailItem">
                                        <span className="itemKey">Phone:</span>
                                        <span className="itemValue">
                                            9777329231
                                        </span>
                                    </div>

                                    <div className="detailItem">
                                        <span className="itemKey">
                                            Country:
                                        </span>
                                        <span className="itemValue">India</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="right">
                            <h1 className="title">User Spending</h1>

                            <ResponsiveContainer width="100%" aspect={3 / 1}>
                                <AreaChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <Tooltip />

                                    <Area
                                        type="monotone"
                                        dataKey="total"
                                        stroke="#8884d8"
                                        fill="#8884d8"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* BOTTOM SECTION */}
                    <div className="bottom">

                        <Table />
                    </div>
                </div>
            </div>
        </div>
    );
};
