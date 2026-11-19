import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate, useParams } from "react-router";
import { FaArrowRight, FaSave } from "react-icons/fa";
import style from "../style.module.css";
import axios from "axios";
import swal from 'sweetalert';


const AddUser = () => {
    const navigate = useNavigate();
    // const params = useLocation();
    // console.log(params);
    const { userId } = useParams();

    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        address: {
            street: "",
            city: "",
            suite: "",
            zipcode: ""
        }
    })

    const handleAddUser = (e) => {
        e.preventDefault();
        if (!userId) {
            axios.post('https://jsonplaceholder.typicode.com/users', data).then(res => {
                console.log(res);
                swal(`${res.data.name} Added In Your List`, {
                    icon: "success",
                    buttons: "OK"
                })
            })
        } else{
            axios.put(`https://jsonplaceholder.typicode.com/users/${userId}` , data).then(res=>{
                console.log(res);                
                swal(`${res.data.name} Edited In Your List`, {
                    icon: "success",
                    buttons: "Ok"
                })
            })
        }
    };

    // بخش پنجم قسمت 6 دقیقه 9

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`).then(res => {
            setData({
                name: res.data.name,
                username: res.data.username,
                email: res.data.email,
                address: {
                    street: res.data.address.street,
                    city: res.data.address.city,
                    suite: res.data.address.suite,
                    zipcode: res.data.address.zipcode
                }

            })
        })
    }, [])

    return (
        <div className={`${style.item_content} mt-5 p-6 bg-gray-900 min-h-screen text-white`}>
            <h4 className="text-center text-2xl font-bold mb-8 text-blue-500">
                {userId ? "ویرایش کاربر" : "افزودن کاربر"}
            </h4>

            <div className="flex justify-center">
                <form
                    onSubmit={handleAddUser}
                    className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-xl p-6 border border-gray-700"
                >
                    {/* بخش اطلاعات اصلی */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">نام و نام خانوادگی</label>
                            <input
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                placeholder="مثلاً: محمد ابراهیمی"
                                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">نام کاربری</label>
                            <input
                                type="text"
                                name="username"
                                value={data.username}
                                onChange={(e) => setData({ ...data, username: e.target.value })}
                                placeholder="مثلاً: Ebrahimim29"
                                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                                required
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">ایمیل</label>
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData({ ...data, email: e.target.value })}
                                placeholder="example@email.com"
                                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-left"
                                dir="ltr"
                                required
                            />
                        </div>
                    </div>

                    {/* بخش آدرس */}
                    <div className="border-t border-gray-700 pt-6 mb-8">
                        <h5 className="text-lg font-medium text-gray-200 mb-4">آدرس</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">شهر</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={data.address.city}
                                    onChange={(e) => setData({ ...data, address: { ...data.address, city: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">خیابان</label>
                                <input
                                    type="text"
                                    name="street"
                                    value={data.address.street}
                                    onChange={(e) => setData({ ...data, address: { ...data.address, street: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">پلاک</label>
                                <input
                                    type="text"
                                    name="houseCode"
                                    value={data.address.suite}
                                    onChange={(e) => setData({ ...data, address: { ...data.address, suite: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">کد پستی</label>
                                <input
                                    type="text"
                                    name="postalCode"
                                    value={data.address.zipcode}
                                    onChange={(e) => setData({ ...data, address: { ...data.address, zipcode: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
                                />
                            </div>
                        </div>
                    </div>

                    {/* دکمه‌ها */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                        <button className="flex items-center gap-2 bg-gray-600 hover:bg-gray-500 text-white px-5 py-2.5 rounded-lg transition-colors"
                            onClick={() => navigate(-1)}
                        >
                            <FaArrowRight />
                            بازگشت
                        </button>

                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-green-900/50"
                        >
                            <FaSave />
                            {userId ? "ویرایش" : "افزودن"}
                        </button>
                    </div>
                </form>
            </div>
            <Outlet />
        </div>
    );
};

export default AddUser;

