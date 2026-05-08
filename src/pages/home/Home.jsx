import "./home.scss";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { Navbar } from "../../components/navbar/Navbar";
import { Widgets } from "../../components/widget/Widget";

export const Home = () => {
    return (
        <div className="home1">
            <Sidebar />

            <div className="homecontainer">
                <Navbar />

                <Widgets />
            </div>
        </div>
    );
};
