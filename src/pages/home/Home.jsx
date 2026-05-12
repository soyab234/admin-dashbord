import "./home.scss";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { Navbar } from "../../components/navbar/Navbar";
import { Widgets } from "../../components/widget/Widget";
import { Featured } from "../../components/featured/Featured";
import { Chart } from "../../components/chart/Chart";
import { Table } from "../../components/table/Table";
export const Home = () => {
    return (
        <div className="home1">
            <Sidebar />

            <div className="homecontainer">
                <Navbar />
                <Widgets />
                <div className="chats">
                    <Featured />
                    <Chart />
                </div>
                <div className="listContainer">
                    <Table />
                </div>
            </div>
        </div>
    );
};
