import { FaBackward, FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import style from "../style.module.css";
import { Link, useNavigate } from "react-router";
import swal from 'sweetalert';
import { useEffect, useState } from "react";
import axios from "axios";

const Users = () => {

    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users').then(res => {
            setUsers(res.data)
        }).catch(err => {
            console.log(err);
        })
    }, [])

    const handleDelete = (itemId) => {
        swal({
            title: "Delete Record!",
            text: `Are You Sure Delete ${itemId}`,
            icon: "warning",
            buttons: true,
            dangerMode: true
        })
            .then((willDelete) => {
                if (willDelete) {
                    axios({
                        method: "DELETE",
                        url: `https://jsonplaceholder.typicode.com/users/${itemId}`
                    }).then(res => {
                        if(res.status == 200){
                            const newUsers = users.filter(u=>u.id !== itemId);
                            setUsers(newUsers);
                            // console.log(res);
                            swal("Poof! Your Imaginary File Has Been Deleted! ", {
                                icon: "success",
                                buttons: "Understanded"
                            });
                        }else{
                            swal("No Successes", {
                                icon: "error",
                                buttons: "Understanded"
                            })
                        }
                    })
                } else {
                    swal("Your Imaginary File Is Safe!")                    
                }
            })
    }

    // ----------Async & Await:

    // const prom  = (id) => {
    //     return axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
    // }

    // const func = async (id) => {
    //     const res = await prom(id);
    //     console.log(res.data);        
    //     console.log(id);        
    // }

    // for (const item of [1,2,3,4,5,6]){
    //     func(item)
    // }

    return (
        <div className={`${style.item_content} mt-5 p-6 bg-gray-900 min-h-screen text-white`}>
            <h4 className="text-center text-2xl font-bold mb-8">مدیریت کاربران</h4>

            {/* بخش جستجو و دکمه افزودن */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div className="w-full md:w-1/3">
                    <input
                        type="text"
                        placeholder="جستجو..."
                        className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
                    />
                </div>
                <Link to="/user/add" state={"vue"}>
                    <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                        <FaPlus /> افزودن کاربر
                    </button>
                </Link>
            </div>

            <div className="overflow-x-auto shadow-lg rounded-lg">

                {users.length ? (
                    <table className="w-full text-left border-collapse bg-gray-800">
                        <thead>
                            <tr className="bg-gray-700 text-gray-300 border-b-2 border-amber-500">
                                <th className="p-4 text-center">#</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">UserName</th>
                                <th className="p-4">Email</th>
                                <th className="p-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id}
                                    className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                                    <td className="p-4 text-center">{u.id}</td>
                                    <td className="p-4">{u.name}</td>
                                    <td className="p-4">{u.username}</td>
                                    <td className="p-4">{u.email}</td>
                                    <td className="p-4 flex justify-center gap-4 text-xl">

                                        <button className="text-blue-400 hover:text-blue-300"
                                            onClick={()=>navigate(`/user/add/${u.id}`)}>
                                            <FaEdit/>
                                        </button>

                                        <button className="text-red-400 hover:text-red-300"
                                            onClick={() => handleDelete(u.id)}><FaTrash /></button>

                                        <button className="text-yellow-600 hover:text-green-600"
                                            onClick={() => navigate("/post", {
                                                state: { x: "react", y: "php" }
                                            })}
                                        ><FaBackward /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <h4 className="text-emerald-500 bg-red-400 text-center">Please Wait...</h4>
                )}
            </div>
        </div>
    );
};

export default Users;