import "./Featured.scss";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export const Featured = () => {
    return (
        <div className="featured">
            <div className="top">
                <h1 className="title">Total Revenue</h1>
                <MoreVertIcon fontSize="small" />
            </div>
            <div className="bottom">
                <div className="featuredChart">
                    <CircularProgressbar
                        strokeWidth={5}
                        value={56}
                        text="56%"
                        styles={{
                            path: {
                                stroke: "#6439ff",
                            },
                            text: {
                                fill: "#6439ff",
                                fontSize: "16px",
                            },
                            trail: {
                                stroke: "#eee",
                            },
                        }}
                    />
                </div>
                <div className="title">Total sales made today</div>
                <div className="amount">$1,345</div>
                <div className="desc">Previous transaction processing is complete; however, the latest transaction may not be included.</div>
            </div>
        </div>
    );
};
