import "./New.scss";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { Navbar } from "../../components/navbar/Navbar";

export const New = () => {
    return (
        <div className="new">
            <Sidebar />

            <div className="newContainer">
                <Navbar />

                <div className="top">
                    <h1>Add New User</h1>
                </div>

                <div className="bottom">
                    <div className="left">
                        <img
                            src="https://icon-library.com/images/no-image-icon/no-image-icon-0.jpg"
                            alt=""
                        />
                    </div>

                    <div className="right">
                        <form>
                            <div className="formInput">
                                <label>Username</label>
                                <input type="text" placeholder="john_doe" />
                            </div>

                            <div className="formInput">
                                <label>Name</label>
                                <input type="text" placeholder="John Doe" />
                            </div>

                            <div className="formInput">
                                <label>Email</label>
                                <input
                                    type="email"
                                    placeholder="john@gmail.com"
                                />
                            </div>

                            <div className="formInput">
                                <label>Phone</label>
                                <input
                                    type="text"
                                    placeholder="+91 9876543210"
                                />
                            </div>

                            <div className="formInput">
                                <label>Password</label>
                                <input type="password" />
                            </div>

                            <div className="formInput">
                                <label>Address</label>
                                <input
                                    type="text"
                                    placeholder="Bangalore"
                                />
                            </div>

                            <div className="formInput">
                                <label>Country</label>
                                <input type="text" placeholder="India" />
                            </div>

                            <button type="submit">Send</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};