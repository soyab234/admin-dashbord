// DataTable.jsx

import "./dataTable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { Link } from "react-router-dom";

const columns = [
    {
        field: "id",
        headerName: "ID",
        width: 70,
    },

    {
        field: "user",
        headerName: "User",
        width: 230,
        renderCell: (params) => {
            return (
                <div className="cellWithImg">
                    <img className="cellImg" src={params.row.img} alt="" />
                    {params.row.username}
                </div>
            );
        },
    },

    {
        field: "email",
        headerName: "Email",
        width: 250,
    },

    {
        field: "age",
        headerName: "Age",
        width: 100,
    },

    {
        field: "status",
        headerName: "Status",
        width: 120,
        renderCell: (params) => {
            return (
                <div className={`cellWithStatus ${params.row.status}`}>
                    {params.row.status}
                </div>
            );
        },
    },

    {
        field: "action",
        headerName: "Action",
        width: 180,
        renderCell: () => {
            return (
                <div className="cellAction">
                    <Link to="/users/test" style={{ textDecoration: "none" }}>
                        <div className="viewButton">View</div>
                    </Link>
                    <div className="deleteButton">Delete</div>
                </div>
            );
        },
    },
];

const rows = [
    {
        id: 1,
        username: "Roxie",
        img: "https://i.pravatar.cc/40?img=1",
        status: "active",
        email: "snow@gmail.com",
        age: 35,
    },
    {
        id: 2,
        username: "Lannister",
        img: "https://i.pravatar.cc/40?img=2",
        status: "pending",
        email: "lannister@gmail.com",
        age: 42,
    },
    {
        id: 3,
        username: "Clifford",
        img: "https://i.pravatar.cc/40?img=3",
        status: "passive",
        email: "clifford@gmail.com",
        age: 28,
    },
    {
        id: 4,
        username: "Jamie",
        img: "https://i.pravatar.cc/40?img=4",
        status: "active",
        email: "jamie@gmail.com",
        age: 30,
    },
];

export const DataTable = () => {
    return (
        <div className="datatable">
            <div className="datatableTitle"> Add new user
                <Link to="/users/new" className="link">
                    <button>Add New</button>
                </Link>
            </div>
            <DataGrid
                className="datagrid"
                rows={rows}
                columns={columns}
                pageSize={8}
                rowsPerPageOptions={[8]}
                checkboxSelection
            />
        </div>
    );
};
